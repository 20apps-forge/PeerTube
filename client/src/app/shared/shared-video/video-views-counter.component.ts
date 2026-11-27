import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { NumberFormatterPipe } from '@app/shared/shared-main/common/number-formatter.pipe'
import { Video } from '@app/shared/shared-main/video/video.model'

@Component({
  selector: 'my-video-views-counter',
  template: `
    @if (video()) {
      <span class="views-counter" i18n>{ video().views, plural, =0 {No views} =1 {1 view} other {{{ video().views | myNumberFormatter }} views} }</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, NumberFormatterPipe ]
})
export class VideoViewsCounterComponent {
  readonly video = input<Video>()
}
