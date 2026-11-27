import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { Video } from '@app/shared/shared-main/video/video.model'

@Component({
  selector: 'my-privacy-badge',
  template: `
    @if (video()?.privacy) {
      <span class="badge bg-secondary">{{ video().privacy.label }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class PrivacyBadgeComponent {
  readonly video = input<Video>()
}
