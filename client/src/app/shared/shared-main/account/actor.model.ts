import { ActorImage, Actor as ActorServerModel, BlockStatus } from '@peertube/peertube-models'

export class Actor implements ActorServerModel {
  id: number
  name: string
  displayName: string
  url: string
  host: string
  avatars: ActorImage[]
  avatar?: ActorImage
  followersCount?: number
  followingCount?: number
  hostRedundancyAllowed?: boolean
  mutedByInstance?: boolean
  mutedServerByInstance?: boolean
  createdAt?: string | Date
  updatedAt?: string | Date

  static IS_LOCAL (host: string): boolean {
    if (!host) return true
    if (typeof window !== 'undefined') return host === window.location.host
    return false
  }

  static CREATE_BY_STRING (displayName: string, nameWithHost: string): string {
    return displayName ? `${displayName} (${nameWithHost})` : nameWithHost
  }

  get nameWithHost (): string {
    return this.host ? `${this.name}@${this.host}` : this.name
  }

  get nameWithHostForced (): string {
    const h = this.host || (typeof window !== 'undefined' ? window.location.host : 'localhost')
    return `${this.name}@${h}`
  }

  constructor (hash: Partial<ActorServerModel> = {}) {
    Object.assign(this, hash)
    this.avatars = hash.avatars || (hash.avatar ? [ hash.avatar ] : [])
  }

  updateAvatar (newAvatars: ActorImage[]) {
    this.avatars = newAvatars
    this.avatar = newAvatars[0]
  }

  resetAvatar () {
    this.avatars = []
    this.avatar = undefined
  }

  updateBlockStatus (status: BlockStatus | { mutedByInstance?: boolean; mutedServerByInstance?: boolean }) {
    if ('mutedByInstance' in status && status.mutedByInstance !== undefined) this.mutedByInstance = status.mutedByInstance
    if ('mutedServerByInstance' in status && status.mutedServerByInstance !== undefined) this.mutedServerByInstance = status.mutedServerByInstance
    if ('accounts' in status && status.accounts) {
      const entry = status.accounts[this.nameWithHost] || status.accounts[this.name]
      if (entry) this.mutedByInstance = entry.blockedByServer || entry.blockedByUser
    }
    if ('hosts' in status && status.hosts && this.host) {
      const h = status.hosts[this.host]
      if (h) this.mutedServerByInstance = h.blockedByServer || h.blockedByUser
    }
  }
}
