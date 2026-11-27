import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoPlaylistElement as ServerElement, VideoPlaylistElementType } from '@peertube/peertube-models'

export class VideoPlaylistElement implements ServerElement {
  id: number
  position: number
  startTimestamp?: number | null
  stopTimestamp?: number | null
  type: VideoPlaylistElementType
  video?: Video

  constructor (hash: Partial<ServerElement>) {
    Object.assign(this, hash)
    if (hash.video) this.video = new Video(hash.video)
  }
}
