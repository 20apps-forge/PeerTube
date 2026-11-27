import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-progress-bar',
  template: `
    <div class="progress" style="height: 8px;">
      <div class="progress-bar bg-primary" role="progressbar" [style.width.%]="value()"></div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class ProgressBarComponent {
  readonly value = input<number>(0)
  readonly max = input<number>(100)
}
