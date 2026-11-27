import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { AuthService } from '@app/core'

@Component({
  selector: 'my-channels-setup-message',
  template: `
    @if (hasNoChannels) {
      <div class="alert alert-info">
        <span i18n>You do not have any video channel yet.</span>
        @if (!hideLink()) {
          <a routerLink="/my-library/video-channels/create" class="ms-1 alert-link" i18n>Create a channel</a>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink ]
})
export class ChannelsSetupMessageComponent {
  private authService = inject(AuthService)
  readonly hideLink = input(false, { transform: booleanAttribute })

  get hasNoChannels () {
    const user = this.authService.getUser()
    return user && (!user.videoChannels || user.videoChannels.length === 0)
  }
}
