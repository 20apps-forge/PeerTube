import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { Video } from '@app/shared/shared-main/video/video.model'

@Component({
  selector: 'my-video-state-badge',
  template: `
    @if (video()?.state) {
      <span class="badge bg-info">{{ video().state.label }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class VideoStateBadgeComponent {
  readonly video = input<Video>()
}
