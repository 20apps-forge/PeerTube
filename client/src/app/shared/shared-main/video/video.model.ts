import { ConstantLabel, Video as VideoServerModel, VideoPrivacyType, VideoScheduleUpdate, VideoState, VideoStateType } from '@peertube/peertube-models'
import { Account } from '../account/account.model'
import { VideoChannel } from '../channel/video-channel.model'

export class Video implements VideoServerModel {
  id: number
  uuid: string
  shortUUID: string
  url: string
  name: string
  category: ConstantLabel<number>
  licence: ConstantLabel<number>
  language: ConstantLabel<string>
  privacy: ConstantLabel<VideoPrivacyType>
  nsfw: boolean
  nsfwFlags: number
  nsfwSummary?: string
  truncatedDescription?: string
  description?: string
  isLocal: boolean
  duration: number
  aspectRatio?: number
  views: number
  viewers?: number
  likes: number
  dislikes: number
  thumbnailPath: string
  previewPath: string
  embedPath: string
  embedUrl?: string
  thumbnails: any[] = []
  downloads?: number = 0
  videoSource?: any
  createdAt: string | Date
  updatedAt: string | Date
  publishedAt: string | Date
  originallyPublishedAt?: string | Date | null
  isLive: boolean
  state?: ConstantLabel<VideoStateType>
  account: Account
  channel: VideoChannel
  userHistory?: { currentTime: number }
  scheduledUpdate?: VideoScheduleUpdate
  blacklisted?: boolean
  blacklistedReason?: string
  waitTranscoding?: boolean
  liveSchedules?: any[]
  files?: any[]
  streamingPlaylists?: any[]
  tags?: string[]
  support?: string
  commentsEnabled?: boolean
  commentsPolicy?: ConstantLabel<any>
  downloadEnabled?: boolean
  embedPrivacyPolicy?: ConstantLabel<any>
  descriptionPath?: string
  inputFileUpdatedAt?: string | Date
  trackerUrls?: string[]

  static buildDefaultThumbnailUrl () {
    return '/assets/images/default-thumbnail.svg'
  }

  static buildWatchUrl (video: { shortUUID?: string; uuid?: string }): string {
    return `/w/${video?.shortUUID || video?.uuid || ''}`
  }

  static buildManageUrl (video: { shortUUID?: string; uuid?: string }): string {
    return `/videos/update/${video?.shortUUID || video?.uuid || ''}`
  }

  constructor (hash: Partial<VideoServerModel> = {}) {
    Object.assign(this, hash)
    this.account = new Account(hash.account || {})
    this.channel = new VideoChannel(hash.channel || {})
    this.thumbnailPath = hash.thumbnailPath || Video.buildDefaultThumbnailUrl()
    this.previewPath = hash.previewPath || this.thumbnailPath
    this.embedUrl = hash.embedUrl || hash.embedPath || `/videos/embed/${this.shortUUID || this.uuid || ''}`
    this.thumbnails = hash.thumbnails || [ { url: this.thumbnailPath, width: 480 } ]
    this.downloads = hash.downloads ?? 0
  }

  get byVideoChannel (): string {
    return this.channel?.nameWithHost || this.channel?.name || 'channel'
  }

  get byAccount (): string {
    return this.account?.nameWithHost || this.account?.name || 'user'
  }

  isVideoPublished (): boolean {
    return this.state?.id === VideoState.PUBLISHED || !this.state
  }

  isNSFWBlurForUser (user?: any, _serverConfig?: any): boolean {
    if (!this.nsfw) return false
    return user?.nsfwPolicy === 'blur'
  }

  isNSFWHiddenForUser (user?: any, _serverConfig?: any): boolean {
    if (!this.nsfw) return false
    return user?.nsfwPolicy === 'do_not_list'
  }

  isNSFWHiddenOrWarned (user?: any, _serverConfig?: any): boolean {
    if (!this.nsfw) return false
    return user?.nsfwPolicy !== 'display'
  }

  canBypassPassword (_user?: any): boolean {
    return false
  }

  canRunTranscoding (_user?: any): boolean {
    return this.isLocal !== false
  }

  canRemoveAllHLSOrWebFiles (_user?: any): boolean {
    return (this.files?.length || 0) > 0 || (this.streamingPlaylists?.length || 0) > 0
  }

  canRemoveOneFile (_user?: any): boolean {
    return (this.files?.length || 0) > 0 || (this.streamingPlaylists?.length || 0) > 0
  }

  canGenerateTranscription (_user?: any, _transcriptionEnabled?: boolean): boolean {
    return this.isLocal !== false
  }

  buildLikeAndDislikePercents (): { likePercent: number; dislikePercent: number } {
    const total = (this.likes || 0) + (this.dislikes || 0)
    if (total === 0) return { likePercent: 0, dislikePercent: 0 }
    const likePercent = Math.round(((this.likes || 0) / total) * 100)
    return { likePercent, dislikePercent: 100 - likePercent }
  }
}
