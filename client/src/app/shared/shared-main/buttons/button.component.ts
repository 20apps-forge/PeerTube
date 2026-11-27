import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { GlobalIconComponent, GlobalIconName } from '../../shared-icons/global-icon.component'

@Component({
  selector: 'my-button',
  template: `
    @if (ptRouterLink()) {
      <a [routerLink]="ptRouterLink()" [queryParams]="ptQueryParams()" [class]="buttonClasses()" [attr.title]="title()">
        @if (icon()) { <my-global-icon [iconName]="icon()"></my-global-icon> }
        <ng-content></ng-content>
      </a>
    } @else if (href()) {
      <a [href]="href()" target="_blank" rel="noopener noreferrer" [class]="buttonClasses()" [attr.title]="title()">
        @if (icon()) { <my-global-icon [iconName]="icon()"></my-global-icon> }
        <ng-content></ng-content>
      </a>
    } @else {
      <button type="button" [disabled]="disabled() || loading()" [class]="buttonClasses()" [attr.title]="title()">
        @if (icon()) { <my-global-icon [iconName]="icon()"></my-global-icon> }
        <ng-content></ng-content>
      </button>
    }
  `,
  styles: [`
    :host { display: inline-block; }
    .icon-only { padding: 6px; border-radius: 50%; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ CommonModule, RouterLink, GlobalIconComponent ]
})
export class ButtonComponent {
  readonly theme = input<'primary' | 'secondary' | 'tertiary' | 'orange' | 'danger'>('secondary')
  readonly icon = input<GlobalIconName | undefined>(undefined)
  readonly rounded = input(false, { transform: booleanAttribute })
  readonly disabled = input(false, { transform: booleanAttribute })
  readonly loading = input(false, { transform: booleanAttribute })
  readonly responsiveLabel = input(false, { transform: booleanAttribute })
  readonly ptRouterLink = input<string | any[] | undefined>(undefined)
  readonly ptQueryParams = input<Record<string, any> | undefined>(undefined)
  readonly href = input<string | undefined>(undefined)
  readonly title = input<string | undefined>(undefined)
  readonly inheritColor = input(false, { transform: booleanAttribute })
  readonly autoFontSize = input(false, { transform: booleanAttribute })
  readonly label = input<string | undefined>(undefined)

  buttonClasses () {
    const t = this.theme() === 'orange' ? 'primary' : this.theme()
    return `peertube-button ${t}-button ${this.rounded() ? 'rounded-circle icon-only' : ''}`
  }
}
