import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-date-group-label',
  template: `<div class="text-muted fw-semibold small my-2">{{ label() }}</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class DateGroupLabelComponent {
  readonly label = input<string>('')
  readonly date = input<string | Date | undefined>(undefined)
}
