import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { LogoType } from '@peertube/peertube-models'
import { environment } from 'src/environments/environment'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class InstanceLogoService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  getAllLogos (): Observable<Record<string, any>> {
    return of({
      'avatar': null,
      'banner': null,
      'favicon': null,
      'header-square': null,
      'header-wide': null,
      'opengraph': null
    })
  }

  updateAvatar (image: Blob | File) {
    const data = new FormData()
    data.append('avatarfile', image)
    return this.authHttp.post(environment.apiUrl + '/api/v1/config/instance-avatar/pick', data)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteAvatar () {
    return this.authHttp.delete(environment.apiUrl + '/api/v1/config/instance-avatar')
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateBanner (_image: Blob | File) {
    return of({})
  }

  deleteBanner () {
    return of({})
  }

  updateLogo (_image: Blob | File, _type: LogoType) {
    return of({})
  }

  deleteLogo (_type: LogoType) {
    return of({})
  }
}
