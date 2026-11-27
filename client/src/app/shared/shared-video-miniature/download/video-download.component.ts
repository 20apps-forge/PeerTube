import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, output, viewChild } from '@angular/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'
import { VideoCaption } from '@peertube/peertube-models'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoDetails } from '@app/shared/shared-main/video/video-details.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'my-video-download',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Download video</h4>
        <button type="button" class="border-0 p-0" (click)="close()">
          <my-global-icon iconName="cross"></my-global-icon>
        </button>
      </div>
      <div class="modal-body">
        @if (activeVideo) {
          <div class="list-group">
            @for (file of files; track file.id || $index) {
              <a
                class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                [href]="file.fileDownloadUrl || file.fileUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{{ file.resolution?.label || 'Video' }}</span>
                <my-global-icon iconName="download"></my-global-icon>
              </a>
            }
          </div>
        }
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, GlobalIconComponent ]
})
export class VideoDownloadComponent {
  private modalService = inject(NgbModal)

  readonly videoPassword = input<string>()
  readonly modalClosed = output<void>()
  readonly modal = viewChild<any>('modal')

  activeVideo?: Video | VideoDetails
  captions: VideoCaption[] = []
  private modalRef?: NgbModalRef

  get files () {
    const v = this.activeVideo as any
    if (!v) return []
    if (v.files?.length) return v.files
    const hls = v.streamingPlaylists?.[0]?.files
    return hls || []
  }

  show (video: Video | VideoDetails, captions: VideoCaption[] = []) {
    this.activeVideo = video
    this.captions = captions
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
    this.modalRef.result.finally(() => this.modalClosed.emit())
    return this.modalRef
  }
}
