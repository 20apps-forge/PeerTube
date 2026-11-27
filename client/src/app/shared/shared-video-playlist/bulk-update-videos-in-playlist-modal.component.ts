import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap'
import { VideosExistInPlaylists } from '@peertube/peertube-models'

@Component({
  selector: 'my-bulk-update-videos-in-playlist-modal',
  template: `
    <ng-template #modal let-close="close">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Add to playlist</h4>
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
export class BulkUpdateVideosInPlaylistModalComponent {
  private modalService = inject(NgbModal)
  readonly modal = viewChild<any>('modal')

  selectedVideos: Video[] = []
  private modalRef?: NgbModalRef

  show (options: { videos: Video[], videosContainedInPlaylists?: VideosExistInPlaylists }) {
    this.selectedVideos = options.videos || []
    this.modalRef = this.modalService.open(this.modal(), { centered: true })
  }
}
