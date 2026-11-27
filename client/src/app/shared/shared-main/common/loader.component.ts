import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-loader',
  template: `
    @if (loading()) {
      <div class="d-flex justify-content-center my-4">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class LoaderComponent {
  readonly loading = input<boolean>(false)
  readonly size = input<string>('md')
}
