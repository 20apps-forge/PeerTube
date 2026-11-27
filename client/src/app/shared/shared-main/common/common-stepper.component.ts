import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-common-stepper',
  template: `<div class="d-flex gap-2 mb-3"><ng-content></ng-content></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class CommonStepperComponent {
  readonly steps = input<any[]>([])
  readonly currentStep = input<number>(0)
  selectedIndex = 0
}
