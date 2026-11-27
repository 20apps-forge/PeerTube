import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core'

@Component({
  selector: 'my-feature-boolean',
  template: `
    <span class="badge" [class.bg-success]="value()" [class.bg-secondary]="!value()">
      {{ value() ? 'Enabled' : 'Disabled' }}
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeatureBooleanComponent {
  readonly value = input(false, { transform: booleanAttribute })
}
