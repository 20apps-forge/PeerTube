import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

const mascotSvg = (accent: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="96" height="96"><circle cx="60" cy="60" r="52" fill="${accent}" opacity="0.15"/><path d="M40 34v52l22-12V46L40 34zm22 12v28l22-14-22-14z" fill="#f1680d"/></svg>`

const images = {
  about: mascotSvg('#f1680d'),
  terms: mascotSvg('#2f80ed'),
  success: mascotSvg('#198754'),
  channel: mascotSvg('#f1680d'),
  account: mascotSvg('#f1680d')
}

export type MascotImageName = keyof typeof images

@Component({
  selector: 'my-signup-mascot',
  styleUrls: [ './signup-mascot.component.scss' ],
  template: `<div class="root" [innerHTML]="html"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class SignupMascotComponent {
  private sanitize = inject(DomSanitizer)

  readonly imageName = input<MascotImageName>(undefined)

  get html () {
    return this.sanitize.bypassSecurityTrustHtml(images[this.imageName()] || images.about)
  }
}
