import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

export interface HorizontalMenuEntry {
  label: string
  routerLink?: string | any[]
  queryParams?: Record<string, any>
  parent?: boolean
  pluginSelectorId?: string
  isDisplayed?: () => boolean
  children?: HorizontalMenuEntry[]
}

@Component({
  selector: 'my-horizontal-menu',
  template: `
    <nav class="d-flex gap-3 border-bottom pb-2 overflow-auto" [class.mb-3]="withMarginBottom() !== false && withMarginBottom() !== 'false'">
      @for (entry of menuEntries(); track entry.label) {
        @if (!entry.isDisplayed || entry.isDisplayed()) {
          <a
            [routerLink]="entry.routerLink || '.'"
            [queryParams]="entry.queryParams"
            routerLinkActive="active fw-bold text-primary border-bottom border-primary border-2"
            class="text-decoration-none px-2 py-1 text-nowrap"
            style="color: var(--fg-300);"
          >{{ entry.label }}</a>
        }
      }
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ RouterLink, RouterLinkActive ]
})
export class HorizontalMenuComponent {
  readonly menuEntries = input<HorizontalMenuEntry[]>([])
  readonly withMarginBottom = input<boolean | string>(true)
}
