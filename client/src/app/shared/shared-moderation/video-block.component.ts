import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, output, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { VideoBlockService } from './video-block.service'

@Component({
  selector: 'my-video-block',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Block video</h4>
        <button type="button" class="btn-close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <label class="form-label" i18n>Reason</label>
        <textarea class="form-control" [(ngModel)]="reason" rows="3"></textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="peertube-button grey-button" (click)="close()" i18n>Cancel</button>
        <button type="button" class="peertube-button primary-button" (click)="confirm()" i18n>Block</button>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class VideoBlockComponent {
  private modalService = inject(NgbModal)
  private videoBlockService = inject(VideoBlockService)
  private notifier = inject(Notifier)

  readonly videoBlocked = output<void>()
  readonly modal = viewChild<any>('modal')

  videosToBlock: Video[] = []
  reason = ''
  private modalRef?: NgbModalRef

  openModal (videos: Video[]) {
    this.videosToBlock = videos || []
    this.reason = ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  show (videos: Video[]) {
    this.openModal(videos)
  }

  confirm () {
    if (this.videosToBlock.length === 0) return
    this.videoBlockService.blockVideos(this.videosToBlock.map(v => ({ videoId: v.id, reason: this.reason }))).subscribe({
      next: () => {
        this.modalRef?.close()
        this.videoBlocked.emit()
        this.notifier.success($localize`Video blocked`)
      },
      error: err => this.notifier.handleError(err)
    })
  }
}
