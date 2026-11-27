import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, input, OnChanges } from '@angular/core'
import { AuthService, Notifier } from '@app/core'
import { Account } from '@app/shared/shared-main/account/account.model'
import { VideoChannel } from '@app/shared/shared-main/channel/video-channel.model'
import { UserSubscriptionService } from './user-subscription.service'

@Component({
  selector: 'my-subscribe-button',
  template: `
    <button
      type="button"
      class="peertube-button"
      [class.primary-button]="!subscribed"
      [class.grey-button]="subscribed"
      [class.btn-sm]="size() === 'small'"
      (click)="toggleSubscribe()"
    >
      @if (subscribed) {
        <ng-container i18n>Subscribed</ng-container>
      } @else {
        <ng-container i18n>Subscribe</ng-container>
      }
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class SubscribeButtonComponent implements OnChanges {
  private authService = inject(AuthService)
  private subscriptionService = inject(UserSubscriptionService)
  private notifier = inject(Notifier)

  readonly account = input<Account>()
  readonly videoChannels = input<VideoChannel[]>([])
  readonly size = input<'small' | 'normal'>('normal')

  subscribed = false

  ngOnChanges () {
    const channels = this.videoChannels() || []
    if (!this.authService.isLoggedIn() || channels.length === 0) {
      this.subscribed = false
      return
    }
    const uris = channels.map(c => `${c.name}@${c.host}`).filter(Boolean)
    if (uris.length > 0) {
      this.subscriptionService.doesUserFollowChannels(uris).subscribe(res => {
        this.subscribed = uris.every(u => Boolean(res[u]))
      })
    }
  }

  isSubscribedToAll () {
    return this.subscribed
  }

  toggleSubscribe () {
    if (this.subscribed) this.unsubscribe()
    else this.subscribe()
  }

  subscribe () {
    if (!this.authService.isLoggedIn()) {
      this.notifier.info($localize`Please sign in to subscribe to this channel.`)
      return
    }
    const ch = (this.videoChannels() || [])[0]
    if (!ch) return
    const uri = `${ch.name}@${ch.host}`
    this.subscriptionService.addSubscription(uri).subscribe({
      next: () => {
        this.subscribed = true
        this.notifier.success($localize`Subscribed!`)
      },
      error: err => this.notifier.handleError(err)
    })
  }

  unsubscribe () {
    const ch = (this.videoChannels() || [])[0]
    if (!ch) return
    const uri = `${ch.name}@${ch.host}`
    this.subscriptionService.deleteSubscription(uri).subscribe({
      next: () => {
        this.subscribed = false
        this.notifier.info($localize`Unsubscribed`)
      },
      error: err => this.notifier.handleError(err)
    })
  }
}
