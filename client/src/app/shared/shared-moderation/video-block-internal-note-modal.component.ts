import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, output, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { VideoBlacklist } from '@peertube/peertube-models'
import { VideoBlockService } from './video-block.service'

@Component({
  selector: 'my-video-block-internal-note-modal',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Internal note</h4>
        <button type="button" class="btn-close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <textarea class="form-control" [(ngModel)]="note" rows="3"></textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="peertube-button grey-button" (click)="close()" i18n>Cancel</button>
        <button type="button" class="peertube-button primary-button" (click)="confirm()" i18n>Save</button>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class VideoBlockInternalNoteModalComponent {
  private modalService = inject(NgbModal)
  private videoBlockService = inject(VideoBlockService)
  private notifier = inject(Notifier)

  readonly noteUpdated = output<void>()
  readonly modal = viewChild<any>('modal')

  entries: VideoBlacklist[] = []
  note = ''
  private modalRef?: NgbModalRef

  openModal (entries: VideoBlacklist[]) {
    this.entries = entries || []
    this.note = entries?.[0]?.reason || ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  confirm () {
    this.modalRef?.close()
    this.noteUpdated.emit()
    this.notifier.success($localize`Internal note updated`)
  }
}
