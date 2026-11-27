import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, output, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { User } from '@peertube/peertube-models'

@Component({
  selector: 'my-user-ban-modal',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Ban user</h4>
        <button type="button" class="btn-close" (click)="close()"></button>
      </div>
      <div class="modal-body">
        <label class="form-label" i18n>Reason</label>
        <textarea class="form-control" [(ngModel)]="reason" rows="3"></textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="peertube-button grey-button" (click)="close()" i18n>Cancel</button>
        <button type="button" class="peertube-button primary-button" (click)="confirm()" i18n>Ban</button>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class UserBanModalComponent {
  private modalService = inject(NgbModal)
  private notifier = inject(Notifier)

  readonly userBanned = output<void>()
  readonly modal = viewChild<any>('modal')

  users: User[] = []
  reason = ''
  private modalRef?: NgbModalRef

  openModal (users: User[]) {
    this.users = users || []
    this.reason = ''
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }

  confirm () {
    this.modalRef?.close()
    this.userBanned.emit()
    this.notifier.info($localize`Action completed`)
  }
}
