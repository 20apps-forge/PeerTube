import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Notifier } from '@app/core'
import { TimeDurationFormatterPipe } from '@app/shared/shared-main/date/time-duration-formatter.pipe'
import { VideoPlaylistElement } from './video-playlist-element.model'
import { VideoPlaylist } from './video-playlist.model'
import { VideoPlaylistService } from './video-playlist.service'

@Component({
  selector: 'my-video-playlist-element-miniature',
  template: `
    @if (playlistElement()) {
      <div class="d-flex align-items-center gap-2 p-2 rounded hover-bg" [class.bg-light]="playing()">
        @if (position() !== undefined) {
          <span class="text-muted small" style="min-width: 24px;">{{ position() }}</span>
        }
        @if (playlistElement().video; as v) {
          <a [routerLink]="['/w/p', playlist()?.shortUUID || playlist()?.uuid]" [queryParams]="{ playlistPosition: playlistElement().position }" class="flex-shrink-0">
            <img [src]="v.thumbnailPath || '/assets/images/default-thumbnail.svg'" alt="" style="width: 96px; aspect-ratio: 16/9; object-fit: cover; border-radius: 4px;" />
          </a>
          <div class="min-width-0 flex-grow-1">
            <a [routerLink]="['/w/p', playlist()?.shortUUID || playlist()?.uuid]" [queryParams]="{ playlistPosition: playlistElement().position }" class="fw-medium d-block text-truncate">
              {{ v.name }}
            </a>
            <div class="text-muted small">{{ v.duration | myTimeDurationFormatter }}</div>
          </div>
        }
        @if (owned()) {
          <button type="button" class="btn btn-sm btn-outline-danger" (click)="removeElement()" i18n>Remove</button>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, TimeDurationFormatterPipe ]
})
export class VideoPlaylistElementMiniatureComponent {
  private playlistService = inject(VideoPlaylistService)
  private notifier = inject(Notifier)

  readonly playlistElement = input<VideoPlaylistElement>()
  readonly playlist = input<VideoPlaylist>()
  readonly position = input<number>()
  readonly playing = input(false, { transform: booleanAttribute })
  readonly owned = input(false, { transform: booleanAttribute })

  readonly elementRemoved = output<VideoPlaylistElement>()

  removeElement () {
    const p = this.playlist()
    const el = this.playlistElement()
    if (!p || !el) return
    this.playlistService.removeVideoFromPlaylist(p.id, el.id).subscribe({
      next: () => this.elementRemoved.emit(el),
      error: err => this.notifier.handleError(err)
    })
  }
}
