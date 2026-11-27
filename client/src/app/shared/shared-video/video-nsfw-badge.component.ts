import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { Video } from '@app/shared/shared-main/video/video.model'

@Component({
  selector: 'my-video-nsfw-badge',
  template: `
    @if (video()?.nsfw) {
      <span class="badge bg-warning text-dark" i18n>NSFW</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class VideoNSFWBadgeComponent {
  readonly video = input<Video>()
}
