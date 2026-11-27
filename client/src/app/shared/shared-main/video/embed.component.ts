import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, input, viewChild } from '@angular/core'
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser'
import { Video } from './video.model'

@Component({
  selector: 'my-embed',
  template: `
    <div class="embed-responsive ratio ratio-16x9">
      <iframe
        #iframe
        [src]="safeEmbedUrl"
        allowfullscreen
        frameborder="0"
      ></iframe>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class EmbedComponent {
  readonly video = input<Video>()
  readonly version = input<number>(0)
  readonly enableAPI = input(false, { transform: booleanAttribute })
  readonly mute = input(false, { transform: booleanAttribute })
  readonly autoplay = input(false, { transform: booleanAttribute })

  readonly iframe = viewChild<ElementRef<HTMLIFrameElement>>('iframe')

  constructor (private sanitizer: DomSanitizer) {}

  get safeEmbedUrl (): SafeResourceUrl {
    const v = this.video()
    const path = v?.embedPath || (v?.uuid ? `/videos/embed/${v.uuid}` : 'about:blank')
    const url = path + (this.enableAPI() ? '?api=1' : '')
    return this.sanitizer.bypassSecurityTrustResourceUrl(url)
  }

  getIframe (): HTMLIFrameElement | null {
    return this.iframe()?.nativeElement || null
  }
}
