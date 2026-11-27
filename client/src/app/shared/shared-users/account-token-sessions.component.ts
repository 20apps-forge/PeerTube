import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { User } from '@app/core'

@Component({
  selector: 'my-account-token-sessions',
  template: `
    <div class="my-3">
      <p class="text-muted small" i18n>Active session on this browser.</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class AccountTokenSessionsComponent {
  readonly user = input<User>()
}
