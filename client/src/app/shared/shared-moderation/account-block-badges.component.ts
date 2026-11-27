import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'

export interface AccountBlockBadgeInput {
  blockedByServer?: boolean
  blockedByUser?: boolean
  hostBlockedByServer?: boolean
  hostBlockedByUser?: boolean
  [key: string]: any
}

@Component({
  selector: 'my-account-block-badges',
  template: `
    @if (account()?.blockedByServer || account()?.hostBlockedByServer) {
      <span class="badge bg-danger me-1" i18n>Blocked by instance</span>
    }
    @if (!platformOnly() && (account()?.blockedByUser || account()?.hostBlockedByUser)) {
      <span class="badge bg-warning text-dark" i18n>Muted</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class AccountBlockBadgesComponent {
  readonly account = input<any>()
  readonly platformOnly = input(false, { transform: booleanAttribute })
}
