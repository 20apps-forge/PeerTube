import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { VideoComment } from '@app/shared/shared-video-comment/video-comment.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { AbuseService } from '../abuse.service'

@Component({
  selector: 'my-comment-report',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Report comment</h4>
        <button type="button" class="btn-close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <textarea class="form-control" [(ngModel)]="reason" rows="3" placeholder="Reason"></textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="peertube-button grey-button" (click)="close()" i18n>Cancel</button>
        <button type="button" class="peertube-button primary-button" (click)="submit()" i18n>Report</button>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class CommentReportComponent {
  private modalService = inject(NgbModal)
  private abuseService = inject(AbuseService)
  private notifier = inject(Notifier)

  readonly comment = input<VideoComment>()
  readonly modal = viewChild<any>('modal')

  reason = ''
  private modalRef?: NgbModalRef

  show () {
    this.reason = ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  submit () {
    const c = this.comment()
    if (!c) return
    this.abuseService.reportComment({ comment: { id: c.id }, reason: this.reason || 'Report' }).subscribe({
      next: () => {
        this.modalRef?.close()
        this.notifier.success($localize`Abuse reported!`)
      },
      error: err => this.notifier.handleError(err)
    })
  }
}
