import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { VideoPlaylist } from './video-playlist.model'

@Component({
  selector: 'my-video-playlist-miniature',
  template: `
    @if (playlist()) {
      <div class="video-miniature" [class.display-as-row]="displayAsRow()">
        <a class="video-thumbnail" [routerLink]="targetRoute">
          <img [src]="playlist().thumbnailPath || '/assets/images/default-thumbnail.svg'" [alt]="playlist().displayName" />
          <span class="video-thumbnail-duration-overlay">{{ playlist().videosLength }} videos</span>
        </a>
        @if (!thumbnailOnly()) {
          <div class="video-miniature-details mt-2">
            <a class="video-miniature-name" [routerLink]="targetRoute">{{ playlist().displayName }}</a>
            @if (displayChannel() && playlist().videoChannel) {
              <div class="text-muted small">{{ playlist().videoChannel.displayName }}</div>
            }
            @if (displayDescription() && playlist().description) {
              <div class="text-muted small">{{ playlist().description }}</div>
            }
          </div>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink ]
})
export class VideoPlaylistMiniatureComponent {
  readonly playlist = input<VideoPlaylist>()
  readonly thumbnailOnly = input(false, { transform: booleanAttribute })
  readonly toManage = input(false, { transform: booleanAttribute })
  readonly displayAsRow = input(false, { transform: booleanAttribute })
  readonly displayChannel = input(false, { transform: booleanAttribute })
  readonly displayDescription = input(false, { transform: booleanAttribute })
  readonly displayPrivacy = input(false, { transform: booleanAttribute })

  get targetRoute () {
    const p = this.playlist()
    if (!p) return [ '/' ]
    return this.toManage()
      ? [ '/my-library/video-playlists', p.shortUUID || p.uuid ]
      : [ '/w/p', p.shortUUID || p.uuid ]
  }
}
