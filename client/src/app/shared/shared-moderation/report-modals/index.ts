import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { Account } from '@app/shared/shared-main/account/account.model'
import { Video } from '@app/shared/shared-main/video/video.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { AbuseService } from '../abuse.service'
export { CommentReportComponent } from './comment-report.component'

@Component({
  selector: 'my-account-report',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Report account</h4>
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
export class AccountReportComponent {
  private modalService = inject(NgbModal)
  private abuseService = inject(AbuseService)
  private notifier = inject(Notifier)

  readonly account = input<Account>()
  readonly modal = viewChild<any>('modal')

  reason = ''
  private modalRef?: NgbModalRef

  show (_account?: Account) {
    this.reason = ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  submit () {
    const a = this.account()
    if (!a) return
    this.abuseService.reportAccount({ account: { id: a.id }, reason: this.reason || 'Report' }).subscribe({
      next: () => {
        this.modalRef?.close()
        this.notifier.success($localize`Abuse reported!`)
      },
      error: err => this.notifier.handleError(err)
    })
  }
}

@Component({
  selector: 'my-video-report',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Report video</h4>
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
export class VideoReportComponent {
  private modalService = inject(NgbModal)
  private abuseService = inject(AbuseService)
  private notifier = inject(Notifier)

  readonly video = input<Video>()
  readonly modal = viewChild<any>('modal')

  reason = ''
  private modalRef?: NgbModalRef

  show (_video?: Video) {
    this.reason = ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  submit () {
    const v = this.video()
    if (!v) return
    this.abuseService.reportVideo({ video: { id: v.id }, reason: this.reason || 'Report' }).subscribe({
      next: () => {
        this.modalRef?.close()
        this.notifier.success($localize`Abuse reported!`)
      },
      error: err => this.notifier.handleError(err)
    })
  }
}
