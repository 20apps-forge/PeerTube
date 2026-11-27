import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { AuthService } from '@app/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'

@Component({
  selector: 'my-login-link',
  template: `
    <a [routerLink]="['/login']" [class]="className()" [title]="label() || defaultLabel">
      @if (icon()) {
        <my-global-icon iconName="user"></my-global-icon>
      }
      @if (label() !== '') {
        <span>{{ label() }}</span>
      }
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, GlobalIconComponent ]
})
export class LoginLinkComponent {
  private authService = inject(AuthService)

  readonly className = input<string>('peertube-button-link primary-button')
  readonly icon = input(false, { transform: booleanAttribute })
  readonly label = input<string>($localize`Login`)

  defaultLabel = $localize`Login`
}
