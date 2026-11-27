import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input, output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { User } from '@app/core'
import { ActorAvatarComponent } from '@app/shared/shared-actor-image/actor-avatar.component'
import { NumberFormatterPipe } from '@app/shared/shared-main/common/number-formatter.pipe'
import { FromNowPipe } from '@app/shared/shared-main/date/from-now.pipe'
import { TimeDurationFormatterPipe } from '@app/shared/shared-main/date/time-duration-formatter.pipe'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoActionsDropdownComponent } from './video-actions-dropdown.component'

export interface MiniatureDisplayOptions {
  date?: boolean
  views?: boolean
  by?: boolean
  avatar?: boolean
  privacyLabel?: boolean
  state?: boolean
  blacklistInfo?: boolean
  nsfw?: boolean
}

@Component({
  selector: 'my-video-miniature',
  template: `
    @if (video()) {
      <div class="video-miniature" [class.display-as-row]="displayAsRow()">
        <a
          class="video-thumbnail"
          [routerLink]="['/w', video().shortUUID || video().uuid]"
          [attr.aria-label]="video().name"
        >
          <img
            [src]="video().thumbnailPath || video().previewPath || '/assets/images/default-thumbnail.svg'"
            [alt]="video().name"
            loading="lazy"
          />
          @if (video().isLive) {
            <span class="video-thumbnail-duration-overlay bg-danger text-white" i18n>LIVE</span>
          } @else if (video().duration > 0) {
            <span class="video-thumbnail-duration-overlay">{{ video().duration | myTimeDurationFormatter }}</span>
          }
        </a>

        <div class="video-miniature-information">
          @if (opts.avatar && video().channel) {
            <a [routerLink]="['/c', video().channel.nameWithHost]" class="video-miniature-actor-avatar">
              <my-actor-avatar [actor]="video().channel" actorType="channel" [size]="actorImageSize()"></my-actor-avatar>
            </a>
          }

          <div class="video-miniature-details">
            <a class="video-miniature-name" [routerLink]="['/w', video().shortUUID || video().uuid]" [title]="video().name">
              {{ video().name }}
            </a>

            @if (opts.by !== false && video().channel) {
              <a class="video-miniature-created-by" [routerLink]="['/c', video().channel.nameWithHost]">
                {{ video().channel.displayName }}
              </a>
            }

            <div class="video-miniature-views-date">
              @if (opts.views !== false) {
                <span>{{ video().views | myNumberFormatter }} views</span>
              }
              @if (opts.views !== false && opts.date !== false) {
                <span> • </span>
              }
              @if (opts.date !== false) {
                <span>{{ video().publishedAt | myFromNow }}</span>
              }
            </div>
          </div>

          @if (displayVideoActions()) {
            <my-video-actions-dropdown
              [video]="video()"
              [displayOptions]="{ download: true, update: true, delete: true }"
              (videoRemoved)="videoRemoved.emit()"
            ></my-video-actions-dropdown>
          }
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    CommonModule,
    RouterLink,
    ActorAvatarComponent,
    TimeDurationFormatterPipe,
    NumberFormatterPipe,
    FromNowPipe,
    VideoActionsDropdownComponent
  ]
})
export class VideoMiniatureComponent {
  readonly video = input<Video>()
  readonly user = input<User>()
  readonly displayOptions = input<MiniatureDisplayOptions>({
    date: true,
    views: true,
    by: true,
    avatar: true,
    privacyLabel: false
  })
  readonly displayAsRow = input(false, { transform: booleanAttribute })
  readonly displayVideoActions = input(false, { transform: booleanAttribute })
  readonly highlightLives = input(false, { transform: booleanAttribute })
  readonly actorImageSize = input<string | number>(36)
  readonly thumbnailSizes = input<string>('320px')
  readonly headingLevel = input<number>(3)

  readonly videoRemoved = output<void>()
  readonly videoBlocked = output<void>()
  readonly muted = output<void>()

  get opts (): MiniatureDisplayOptions {
    return this.displayOptions() || { date: true, views: true, by: true, avatar: true }
  }
}
