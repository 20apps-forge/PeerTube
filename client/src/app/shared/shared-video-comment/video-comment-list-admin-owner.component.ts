import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-video-comment-list-admin-owner',
  template: '<div class="my-3 text-muted small" i18n>No comments to review.</div>',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class VideoCommentListAdminOwnerComponent {
  readonly mode = input<'admin' | 'user'>('user')
}
