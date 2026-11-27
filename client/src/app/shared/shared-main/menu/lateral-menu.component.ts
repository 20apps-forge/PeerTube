import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

export type LateralMenuConfig = any

export interface LateralMenuEntry {
  label: string
  routerLink: string | any[]
  iconName?: string
  queryParams?: Record<string, any>
  [key: string]: any
}

@Component({
  selector: 'my-lateral-menu',
  template: `
    <div class="list-group mb-3">
      @for (entry of entries(); track entry.label) {
        <a
          [routerLink]="entry.routerLink"
          routerLinkActive="active"
          class="list-group-item list-group-item-action"
        >{{ entry.label }}</a>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ RouterLink, RouterLinkActive ]
})
export class LateralMenuComponent {
  readonly entries = input<LateralMenuEntry[]>([])
  readonly config = input<LateralMenuConfig>()
  readonly globalQueryParams = input<Record<string, any>>()
}
