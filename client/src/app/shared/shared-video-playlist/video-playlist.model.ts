import { Account } from '@app/shared/shared-main/account/account.model'
import { VideoChannel } from '@app/shared/shared-main/channel/video-channel.model'
import { ConstantLabel, VideoPlaylist as VideoPlaylistServer, VideoPlaylistPrivacyConstant, VideoPlaylistType } from '@peertube/peertube-models'
import { environment } from 'src/environments/environment'

export class VideoPlaylist implements VideoPlaylistServer {
  id: number
  createdAt: Date | string
  updatedAt: Date | string
  description: string | null
  displayName: string
  isLocal: boolean
  videosLength: number
  privacy: VideoPlaylistPrivacyConstant
  thumbnailPath: string
  type: ConstantLabel<VideoPlaylistType>
  uuid: string
  shortUUID: string
  url: string
  embedPath: string
  embedUrl: string
  videoChannelPosition?: number
  ownerAccount?: Account
  videoChannel?: VideoChannel

  constructor (hash: Partial<VideoPlaylistServer>) {
    Object.assign(this, hash)
    this.createdAt = hash.createdAt ? new Date(hash.createdAt) : new Date()
    this.updatedAt = hash.updatedAt ? new Date(hash.updatedAt) : new Date()
    this.thumbnailPath = hash.thumbnailPath
      ? (hash.thumbnailPath.startsWith('http') ? hash.thumbnailPath : environment.apiUrl + hash.thumbnailPath)
      : '/assets/images/default-thumbnail.svg'
    if (hash.ownerAccount) this.ownerAccount = new Account(hash.ownerAccount)
    if (hash.videoChannel) this.videoChannel = new VideoChannel(hash.videoChannel)
  }

  static buildWatchUrl (playlist: { shortUUID?: string; uuid?: string }): string {
    return '/w/p/' + (playlist?.shortUUID || playlist?.uuid || '')
  }

  getThumbnailUrl (_size?: number): string {
    return this.thumbnailPath
  }
}
