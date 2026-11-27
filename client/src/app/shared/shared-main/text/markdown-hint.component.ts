import { ChangeDetectionStrategy, Component } from '@angular/core'
import { GlobalIconComponent } from '../../shared-icons/global-icon.component'

@Component({
  selector: 'my-markdown-hint',
  template: `
    <span class="text-muted small d-inline-flex align-items-center gap-1">
      <my-global-icon iconName="markdown" style="width: 18px; height: 14px;"></my-global-icon>
      Markdown supported
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ GlobalIconComponent ]
})
export class MarkdownHintComponent {}
