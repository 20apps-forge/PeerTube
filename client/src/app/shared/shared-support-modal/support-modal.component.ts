import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, viewChild } from '@angular/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'my-support-modal',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Support {{ name() }}</h4>
        <button type="button" class="border-0 p-0" (click)="close()">
          <my-global-icon iconName="cross"></my-global-icon>
        </button>
      </div>
      <div class="modal-body">
        <p class="mb-0" style="white-space: pre-wrap;">{{ content() }}</p>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, GlobalIconComponent ]
})
export class SupportModalComponent {
  private modalService = inject(NgbModal)

  readonly name = input<string>('')
  readonly content = input<string>('')
  readonly modal = viewChild<any>('modal')

  private modalRef?: NgbModalRef

  show () {
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
    return this.modalRef
  }
}
