import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core'
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'my-alert',
  template: `
    <ngb-alert [type]="type()" [dismissible]="dismissible()">
      <ng-content></ng-content>
    </ngb-alert>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ NgbAlert ]
})
export class AlertComponent {
  readonly type = input<'info' | 'warning' | 'danger' | 'success'>('info')
  readonly dismissible = input(false, { transform: booleanAttribute })
}
