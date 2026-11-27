import { ConstantLabel, VideoCommentPolicyType, VideoDetails as VideoDetailsServerModel, VideoFile, VideoPassword } from '@peertube/peertube-models'
import { Video } from './video.model'

export class VideoDetails extends Video implements VideoDetailsServerModel {
  override description: string = ''
  override support: string = ''
  override tags: string[] = []
  override files: VideoFile[] = []
  override streamingPlaylists: any[] = []
  commentsCount?: number
  override commentsEnabled: boolean = true
  override commentsPolicy: ConstantLabel<VideoCommentPolicyType>
  override downloadEnabled: boolean = true
  videoPasswords?: VideoPassword[]
  hasVideoFile?: boolean
  hasHLSPlaylist?: boolean
  hasWebVideoFiles?: boolean
  pluginData?: Record<string, any>

  constructor (hash: Partial<VideoDetailsServerModel> = {}) {
    super(hash)
    this.description = hash.description || ''
    this.support = hash.support || ''
    this.tags = hash.tags || []
    this.files = hash.files || []
    this.streamingPlaylists = hash.streamingPlaylists || []
    this.hasVideoFile = this.files.length > 0 || this.streamingPlaylists.length > 0
    this.hasWebVideoFiles = this.files.length > 0
    this.hasHLSPlaylist = this.streamingPlaylists.length > 0
  }

  getFiles () {
    return this.files || []
  }

  getHLSFiles () {
    return this.streamingPlaylists?.[0]?.files || []
  }

  getAllFiles () {
    return [ ...this.getFiles(), ...this.getHLSFiles() ]
  }

  hasHlsPlaylist (): boolean {
    return (this.streamingPlaylists?.length || 0) > 0
  }

  getHlsPlaylist () {
    return this.streamingPlaylists?.[0]
  }
}
