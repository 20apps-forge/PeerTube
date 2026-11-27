import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { GlobalIconComponent } from '../../shared-icons/global-icon.component'
import { Syndication } from './syndication.model'

@Component({
  selector: 'my-feed',
  template: `
    @if (syndicationItems()?.length) {
      <a [href]="syndicationItems()[0].url" target="_blank" class="btn btn-sm tertiary-button" title="Subscribe via RSS">
        <my-global-icon iconName="syndication" style="width: 18px; height: 18px;"></my-global-icon>
      </a>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ GlobalIconComponent ]
})
export class FeedComponent {
  readonly syndicationItems = input<Syndication[]>([])
}
