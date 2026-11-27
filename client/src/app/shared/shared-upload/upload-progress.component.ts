import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core'

@Component({
  selector: 'my-upload-progress',
  template: `
    @if (isUploading() || error() || uploaded()) {
      <div class="alert" [class.alert-danger]="!!error()" [class.alert-success]="uploaded() && !error()" [class.alert-info]="isUploading()">
        @if (error()) {
          <div class="d-flex align-items-center justify-content-between">
            <span>{{ error() }}</span>
            @if (enableRetryAfterError()) {
              <button type="button" class="btn btn-sm btn-outline-danger" (click)="retry.emit()" i18n>Retry</button>
            }
          </div>
        } @else if (uploaded()) {
          <span>{{ uploadedLabel() || defaultUploadedLabel }}</span>
        } @else {
          <div>
            <div class="small mb-1" i18n>Uploading ({{ uploadPercents() }}%)...</div>
            <div class="progress" style="height: 8px;">
              <div class="progress-bar" [style.width.%]="uploadPercents()"></div>
            </div>
          </div>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class UploadProgressComponent {
  readonly isUploading = input(false, { transform: booleanAttribute })
  readonly uploadPercents = input<number>(0)
  readonly error = input<string>()
  readonly uploaded = input(false, { transform: booleanAttribute })
  readonly enableRetryAfterError = input(false, { transform: booleanAttribute })
  readonly uploadedLabel = input<string>('')
  readonly retry = output<void>()

  defaultUploadedLabel = $localize`Upload finished`
}
