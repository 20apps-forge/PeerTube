import { Injectable } from '@angular/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoState } from '@peertube/peertube-models'

export interface VideoStateMessage {
  title: string
  main?: string
  manageMain?: string
  manageSecondary?: string
  routerLink?: {
    link: any[]
    queryParams?: Record<string, any>
    text: string
  }
}

@Injectable({ providedIn: 'root' })
export class VideoStateMessageService {
  getVideoError (_video: Video): VideoStateMessage | undefined {
    return undefined
  }

  getVideoWarning (video: Video): VideoStateMessage | undefined {
    if (!video || !video.state) return undefined
    return this.buildWarn({ videoId: video.id, state: video.state.id })
  }

  buildWarn (options: { videoId?: number | string, state?: number }): VideoStateMessage | undefined {
    if (!options?.state) return undefined
    if (options.state === VideoState.TO_TRANSCODE || options.state === VideoState.TO_MOVE_TO_EXTERNAL_STORAGE) {
      return {
        title: $localize`Transcoding in progress`,
        main: $localize`Some resolutions may not be available yet.`
      }
    }
    if (options.state === VideoState.WAITING_FOR_LIVE) {
      return {
        title: $localize`Waiting for live stream`,
        main: $localize`This live stream has not started yet.`
      }
    }
    return undefined
  }

  buildErr (options: { videoId?: number | string, blacklisted?: boolean, blacklistedReason?: string, state?: number }): VideoStateMessage | undefined {
    if (options?.blacklisted) {
      return {
        title: $localize`Blocked video`,
        main: options.blacklistedReason || $localize`This video has been blocked.`
      }
    }
    if (options?.state === VideoState.TRANSCODING_FAILED || options?.state === VideoState.TO_MOVE_TO_EXTERNAL_STORAGE_FAILED) {
      return {
        title: $localize`Video processing failed`,
        main: $localize`An error occurred while processing this video.`
      }
    }
    return undefined
  }
}
