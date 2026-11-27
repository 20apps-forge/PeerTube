import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Video } from '@app/shared/shared-main/video/video.model'
import { TimeDurationFormatterPipe } from '@app/shared/shared-main/date/time-duration-formatter.pipe'

@Component({
  selector: 'my-video-cell',
  template: `
    @if (video()) {
      <div class="d-flex align-items-center gap-2">
        @if (thumbnail()) {
          <a [routerLink]="['/w', video().shortUUID || video().uuid]" class="position-relative d-inline-block flex-shrink-0">
            <img
              [src]="video().thumbnailPath || '/assets/images/default-thumbnail.svg'"
              alt=""
              [style.width.px]="size() === 'small' ? 80 : 110"
              style="aspect-ratio: 16/9; object-fit: cover; border-radius: 4px;"
            />
          </a>
        }
        @if (title()) {
          <div class="min-width-0">
            <a [routerLink]="['/w', video().shortUUID || video().uuid]" class="fw-medium d-block text-truncate">
              {{ video().name }}
            </a>
            @if (displayEditorInfo() && video().channel) {
              <div class="text-muted small">{{ video().channel.displayName }}</div>
            }
          </div>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, TimeDurationFormatterPipe ]
})
export class VideoCellComponent {
  readonly video = input<Video>()
  readonly size = input<'small' | 'normal'>('normal')
  readonly thumbnail = input(true, { transform: booleanAttribute })
  readonly title = input(true, { transform: booleanAttribute })
  readonly displayEditorInfo = input(false, { transform: booleanAttribute })
  readonly accountBlockBadges = input<any>()
  readonly accountBlockBadgesPlatformOnly = input(false, { transform: booleanAttribute })
}
