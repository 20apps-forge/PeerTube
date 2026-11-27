import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, output, viewChild } from '@angular/core'
import { RouterLink } from '@angular/router'
import { AuthService, ConfirmService, Notifier } from '@app/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoService } from '@app/shared/shared-main/video/video.service'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'
import { VideoCaption } from '@peertube/peertube-models'
import { VideoDownloadComponent } from './download/video-download.component'

export type VideoActionsModalName = 'download' | 'blacklist' | 'report' | 'liveInfo'

export interface VideoActionsDisplayType {
  playlist?: boolean
  download?: boolean
  update?: boolean
  blacklist?: boolean
  delete?: boolean
  report?: boolean
  duplicate?: boolean
  muteByUser?: boolean
  muteByServer?: boolean
  liveInfo?: boolean
  removeFiles?: boolean
  transcoding?: boolean
  generateTranscription?: boolean
  transcriptionWidget?: boolean
  retryFailedImport?: boolean
}

@Component({
  selector: 'my-video-actions-dropdown',
  template: `
    <div ngbDropdown [placement]="placement()" container="body" class="d-inline-block">
      <button
        type="button"
        class="action-button"
        [class.peertube-button]="buttonStyled()"
        [class.grey-button]="buttonStyled()"
        ngbDropdownToggle
        aria-label="Video actions"
      >
        <my-global-icon [iconName]="buttonIcon()"></my-global-icon>
      </button>
      <div ngbDropdownMenu>
        @if (displayOptions().download) {
          <button ngbDropdownItem (click)="showDownloadModal()" i18n>Download</button>
        }
        @if (displayOptions().update && isOwned()) {
          <a ngbDropdownItem [routerLink]="['/videos/manage', video().shortUUID || video().uuid]" i18n>Edit</a>
        }
        @if (displayOptions().delete && isOwned()) {
          <button ngbDropdownItem class="text-danger" (click)="removeVideo()" i18n>Delete</button>
        }
      </div>
    </div>

    <my-video-download #videoDownloadModal (modalClosed)="modalClosed.emit('download')"></my-video-download>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, NgbDropdownModule, GlobalIconComponent, VideoDownloadComponent ]
})
export class VideoActionsDropdownComponent {
  private authService = inject(AuthService)
  private videoService = inject(VideoService)
  private confirmService = inject(ConfirmService)
  private notifier = inject(Notifier)

  readonly video = input<Video>()
  readonly videoCaptions = input<VideoCaption[]>([])
  readonly transcriptionWidgetOpened = input(false, { transform: booleanAttribute })
  readonly displayOptions = input<VideoActionsDisplayType>({})
  readonly placement = input<string>('bottom auto')
  readonly buttonIcon = input<any>('more-vertical')
  readonly buttonStyled = input(false, { transform: booleanAttribute })
  readonly actionAvailabilityHint = input(false, { transform: booleanAttribute })

  readonly videoRemoved = output<void>()
  readonly showTranscriptionWidget = output<void>()
  readonly hideTranscriptionWidget = output<void>()
  readonly modalOpened = output<VideoActionsModalName>()
  readonly modalClosed = output<VideoActionsModalName>()

  readonly videoDownloadModal = viewChild<VideoDownloadComponent>('videoDownloadModal')

  isOwned (): boolean {
    const user = this.authService.getUser()
    const v = this.video()
    return Boolean(user && v && v.account?.name === user.account?.name)
  }

  showDownloadModal () {
    this.modalOpened.emit('download')
    const v = this.video()
    if (v) this.videoDownloadModal()?.show(v, this.videoCaptions())
  }

  async removeVideo () {
    const v = this.video()
    if (!v) return
    const res = await this.confirmService.confirm($localize`Do you really want to delete ${v.name}?`, $localize`Delete`)
    if (!res) return

    this.videoService.removeVideo(v.id).subscribe({
      next: () => {
        this.notifier.success($localize`Video ${v.name} deleted`)
        this.videoRemoved.emit()
      },
      error: err => this.notifier.handleError(err)
    })
  }
}
