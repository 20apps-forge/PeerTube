import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-watched-words-list-admin-owner',
  template: '<div class="my-3 text-muted small" i18n>No watched word lists configured.</div>',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class WatchedWordsListAdminOwnerComponent {
  readonly mode = input<'admin' | 'user'>('user')
}
