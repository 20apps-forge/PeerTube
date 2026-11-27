import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, output, viewChild } from '@angular/core'
import { Notifier } from '@app/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'my-bulk-update-videos-modal',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Batch update videos</h4>
        <button type="button" class="btn-close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <p class="mb-0" i18n>Selected videos: {{ selectedVideos.length }}</p>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class BulkUpdateVideosModalComponent {
  private modalService = inject(NgbModal)
  private notifier = inject(Notifier)

  readonly updated = output<void>()
  readonly modal = viewChild<any>('modal')

  selectedVideos: Video[] = []
  private modalRef?: NgbModalRef

  show (options: Video[] | { videos: Video[] }) {
    this.selectedVideos = Array.isArray(options) ? options : (options?.videos || [])
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }
}
