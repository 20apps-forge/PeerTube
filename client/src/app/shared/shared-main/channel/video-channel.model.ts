import { ActorImage, AccountSummary, VideoChannel as VideoChannelServerModel } from '@peertube/peertube-models'
import { Actor } from '../account/actor.model'
import { Account } from '../account/account.model'

export class VideoChannel extends Actor implements VideoChannelServerModel {
  description?: string
  support?: string
  isLocal?: boolean
  banners?: ActorImage[]
  ownerAccount?: AccountSummary
  videosCount?: number
  viewsPerDay?: any[]
  publicEmail?: string
  bannerUrl?: string
  viewsGroupInterval?: any
  totalViews?: number
  ownerBy?: string

  static GET_DEFAULT_AVATAR_URL (_size?: number): string {
    return '/client/assets/images/default-avatar-channel.svg'
  }

  static GET_ACTOR_BANNER_URL (channel: VideoChannel | VideoChannelServerModel): string {
    return (channel as any)?.bannerUrl || channel?.banners?.[0]?.fileUrl || ''
  }

  constructor (hash: Partial<VideoChannelServerModel> = {}) {
    super(hash)
    if (hash.ownerAccount) {
      this.ownerAccount = new Account(hash.ownerAccount)
    }
    this.banners = hash.banners || []
    this.bannerUrl = (hash as any).bannerUrl || this.banners?.[0]?.fileUrl || ''
    this.ownerBy = (hash as any).ownerBy || (this.ownerAccount ? `${this.ownerAccount.displayName || this.ownerAccount.name}` : '')
  }
}
