import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-date-toggle',
  template: `<span [title]="fullDate()">{{ displayDate() }}</span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class DateToggleComponent {
  readonly date = input<string | Date | undefined>(undefined)

  fullDate () {
    const d = this.date()
    return d ? new Date(d).toLocaleString() : ''
  }

  displayDate () {
    const d = this.date()
    if (!d) return ''
    const diffSec = Math.floor((Date.now() - new Date(d).getTime()) / 1000)
    if (diffSec < 60) return 'just now'
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
    if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)}d ago`
    return new Date(d).toLocaleDateString()
  }
}
