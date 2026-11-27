import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-signup-label',
  template: `
    @if (requiresApproval()) {
      <span i18n>Request an account</span>
    } @else {
      <span i18n>Create an account</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class SignupLabelComponent {
  readonly requiresApproval = input(false, { transform: booleanAttribute })
}
