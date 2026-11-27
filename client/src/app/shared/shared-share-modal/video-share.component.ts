import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, output, viewChild } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier } from '@app/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'
import { VideoCaption } from '@peertube/peertube-models'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoPlaylist } from '@app/shared/shared-video-playlist/video-playlist.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'

@Component({
  selector: 'my-video-share',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Share</h4>
        <button type="button" class="border-0 p-0" (click)="closeModal()">
          <my-global-icon iconName="cross"></my-global-icon>
        </button>
      </div>
      <div class="modal-body">
        <label class="form-label" i18n>URL</label>
        <div class="input-group mb-3">
          <input type="text" class="form-control" [value]="shareUrl" readonly />
          <button type="button" class="peertube-button primary-button" (click)="copyUrl()" i18n>Copy</button>
        </div>
        @if (video()) {
          <label class="form-label" i18n>Embed HTML</label>
          <textarea class="form-control" rows="3" readonly>{{ embedHtml }}</textarea>
        }
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule, GlobalIconComponent ]
})
export class VideoShareComponent {
  private modalService = inject(NgbModal)
  private notifier = inject(Notifier)

  readonly video = input<Video>()
  readonly videoCaptions = input<VideoCaption[]>([])
  readonly playlist = input<VideoPlaylist>()
  readonly modalClosed = output<void>()

  readonly modal = viewChild<any>('modal')

  startTime?: number
  playlistPosition?: number
  private openedModal?: NgbModalRef

  get shareUrl (): string {
    const v = this.video()
    const p = this.playlist()
    if (v) {
      const base = `${window.location.origin}/w/${v.shortUUID || v.uuid}`
      return this.startTime ? `${base}?start=${Math.floor(this.startTime)}s` : base
    }
    if (p) {
      return `${window.location.origin}/w/p/${p.shortUUID || p.uuid}`
    }
    return window.location.href
  }

  get embedHtml (): string {
    const v = this.video()
    if (!v) return ''
    return `<iframe width="560" height="315" src="${window.location.origin}/videos/embed/${v.uuid}" frameborder="0" allowfullscreen></iframe>`
  }

  show (startTime?: number, playlistPosition?: number) {
    this.startTime = startTime
    this.playlistPosition = playlistPosition
    this.openedModal = this.modalService.open(this.modal(), { centered: true })
    this.openedModal.result.finally(() => this.modalClosed.emit())
    return this.openedModal
  }

  closeModal () {
    this.openedModal?.close()
  }

  async copyUrl () {
    try {
      await navigator.clipboard.writeText(this.shareUrl)
      this.notifier.success($localize`Copied to clipboard`)
    } catch {
      this.notifier.info(this.shareUrl)
    }
  }
}
