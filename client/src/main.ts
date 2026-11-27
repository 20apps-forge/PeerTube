import { HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http'
import { inject, provideAppInitializer } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import {
  provideRouter,
  RouteReuseStrategy,
  withInMemoryScrolling,
  withPreloading
} from '@angular/router'
import { AppComponent } from '@app/app.component'
import routes from '@app/app.routes'
import {
  AuthService,
  CustomReuseStrategy,
  getCoreProviders,
  PluginService,
  PreloadSelectedModulesList,
  RedirectService,
  ServerService,
  ThemeService
} from '@app/core'
import { PTPrimeTheme } from '@app/core/theme/primeng/primeng-theme'
import { getFormProviders } from '@app/shared/shared-forms/shared-form-providers'
import { LoadingBarModule } from '@ngx-loading-bar/core'
import { LoadingBarHttpClientModule } from '@ngx-loading-bar/http-client'
import { providePrimeNG } from 'primeng/config'
import { firstValueFrom } from 'rxjs'

const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService)
  const headerValue = auth.getRequestHeaderValue()
  if (headerValue && !req.headers.has('Authorization')) {
    return next(req.clone({ setHeaders: { Authorization: headerValue } }))
  }
  return next(req)
}

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptors([ authInterceptor ])),
    providePrimeNG({
      theme: {
        preset: PTPrimeTheme,
        options: {
          darkModeSelector: '.dark-theme'
        }
      }
    }),
    provideRouter(
      routes,
      withPreloading(PreloadSelectedModulesList),
      withInMemoryScrolling({ scrollPositionRestoration: 'disabled' })
    ),
    PreloadSelectedModulesList,
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    LoadingBarModule,
    LoadingBarHttpClientModule,
    ...getCoreProviders(),
    ...getFormProviders(),
    provideAppInitializer(async () => {
      const serverService = inject(ServerService)
      const themeService = inject(ThemeService)
      const redirectService = inject(RedirectService)
      const pluginService = inject(PluginService)

      await firstValueFrom(serverService.getConfig())
      themeService.initialize()
      redirectService.init()
      await pluginService.initializePlugins()
    })
  ]
}).catch(err => console.error(err))
