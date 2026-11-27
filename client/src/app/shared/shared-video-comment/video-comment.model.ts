import { Account } from '@app/shared/shared-main/account/account.model'
import { VideoComment as VideoCommentServer } from '@peertube/peertube-models'

export class VideoComment implements VideoCommentServer {
  id: number
  url: string
  text: string
  threadId: number
  inReplyToCommentId?: number | null
  videoId: number
  createdAt: Date | string
  updatedAt: Date | string
  deletedAt?: Date | string | null
  isDeleted: boolean
  isLocal?: boolean = true
  heldForReview?: boolean
  totalRepliesFromVideoAuthor: number
  totalReplies: number
  account?: Account

  constructor (hash: Partial<VideoCommentServer>) {
    Object.assign(this, hash)
    this.isLocal = hash.isLocal ?? true
    this.createdAt = hash.createdAt ? new Date(hash.createdAt) : new Date()
    this.updatedAt = hash.updatedAt ? new Date(hash.updatedAt) : new Date()
    if (hash.account) this.account = new Account(hash.account)
  }

  get by (): string {
    return this.account ? `${this.account.name}@${this.account.host}` : ''
  }
}
