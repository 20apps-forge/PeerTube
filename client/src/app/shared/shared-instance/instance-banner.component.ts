import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core'
import { ServerService } from '@app/core'
import { findAppropriateImage } from '@peertube/peertube-core-utils'

@Component({
  selector: 'my-instance-banner',
  template: `
    @if (bannerUrl) {
      <img
        [src]="bannerUrl"
        alt=""
        class="w-100 object-fit-cover"
        [class.rounded]="rounded()"
        style="max-height: 200px;"
      />
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class InstanceBannerComponent {
  private serverService = inject(ServerService)
  readonly rounded = input(false, { transform: booleanAttribute })

  get bannerUrl (): string | undefined {
    const banners = this.serverService.getHTMLConfig().instance.banners || []
    return findAppropriateImage(banners, 1200)?.fileUrl
  }
}
