import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap'
import { GlobalIconComponent } from '../../shared-icons/global-icon.component'

@Component({
  selector: 'my-help',
  template: `
    <span class="ms-1 text-muted" [ngbTooltip]="tooltip()" placement="top" style="cursor: help;">
      <my-global-icon iconName="help" style="width: 16px; height: 16px;"></my-global-icon>
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ NgbTooltip, GlobalIconComponent ]
})
export class HelpComponent {
  readonly tooltip = input<string>('')
  readonly helpType = input<string>('custom')
}
