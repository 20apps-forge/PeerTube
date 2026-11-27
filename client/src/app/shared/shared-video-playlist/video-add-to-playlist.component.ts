import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core'
import { AuthService, Notifier } from '@app/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoPlaylist } from './video-playlist.model'
import { VideoPlaylistService } from './video-playlist.service'

@Component({
  selector: 'my-video-add-to-playlist',
  template: `
    <div class="p-2" style="min-width: 220px;">
      @if (playlists.length === 0) {
        <div class="text-muted small" i18n>No playlists found.</div>
      }
      @for (playlist of playlists; track playlist.id) {
        <button type="button" class="dropdown-item" (click)="addToPlaylist(playlist)">
          {{ playlist.displayName }}
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class VideoAddToPlaylistComponent implements OnInit {
  private authService = inject(AuthService)
  private playlistService = inject(VideoPlaylistService)
  private notifier = inject(Notifier)

  readonly video = input<Video>()
  playlists: VideoPlaylist[] = []

  ngOnInit () {
    const user = this.authService.getUser()
    if (!user?.account) return
    this.playlistService.listAccountPlaylists({
      account: user.account,
      restPagination: { start: 0, count: 25 }
    }).subscribe(res => {
      this.playlists = res.data || []
    })
  }

  addToPlaylist (playlist: VideoPlaylist) {
    const v = this.video()
    if (!v) return
    this.playlistService.addVideoInPlaylist(playlist.id, { videoId: v.id }).subscribe({
      next: () => this.notifier.success($localize`Added to ${playlist.displayName}`),
      error: err => this.notifier.handleError(err)
    })
  }
}
