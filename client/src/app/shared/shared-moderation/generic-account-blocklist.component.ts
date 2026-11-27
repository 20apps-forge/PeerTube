import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { BlocklistComponentType } from './blocklist.service'

@Component({
  selector: 'my-generic-account-blocklist',
  template: '<div class="my-3 text-muted small" i18n>No muted accounts.</div>',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class GenericAccountBlocklistComponent {
  readonly mode = input<BlocklistComponentType>('user')
  readonly key = input<string>('')
}
