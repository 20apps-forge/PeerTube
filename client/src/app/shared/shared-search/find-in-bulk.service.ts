import { inject, Injectable } from '@angular/core'
import { VideoChannel } from '@app/shared/shared-main/channel/video-channel.model'
import { VideoChannelService } from '@app/shared/shared-main/channel/video-channel.service'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoService } from '@app/shared/shared-main/video/video.service'
import { VideoPlaylist } from '@app/shared/shared-video-playlist/video-playlist.model'
import { VideoPlaylistService } from '@app/shared/shared-video-playlist/video-playlist.service'
import { Observable } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class FindInBulkService {
  private videoService = inject(VideoService)
  private playlistService = inject(VideoPlaylistService)
  private channelService = inject(VideoChannelService)

  getVideo (id: string): Observable<Video> {
    return this.videoService.getVideo({ videoId: id })
  }

  getPlaylist (id: string): Observable<VideoPlaylist> {
    return this.playlistService.getVideoPlaylist(id)
  }

  getChannel (name: string): Observable<VideoChannel> {
    return this.channelService.getVideoChannel(name)
  }
}
