import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

export interface PlayerVideoSettings {
  theme?: string
  showVideoTitle?: boolean
  showAuthor?: boolean
  showControls?: boolean
  enableP2P?: boolean
  peertubeLink?: boolean
  showContextMenu?: boolean
  [key: string]: any
}

@Injectable({ providedIn: 'root' })
export class PlayerSettingsService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  getVideoSettings (options: { videoId: string | number, raw?: boolean, videoPassword?: string }): Observable<PlayerVideoSettings> {
    let params = new HttpParams()
    if (options.raw) params = params.set('raw', 'true')
    return this.authHttp.get<PlayerVideoSettings>(`${environment.apiUrl}/api/v1/videos/${options.videoId}/player-settings`, { params })
      .pipe(catchError(() => of({})))
  }

  updateVideoSettings (options: { videoId: string | number, settings: PlayerVideoSettings }) {
    return this.authHttp.put(`${environment.apiUrl}/api/v1/videos/${options.videoId}/player-settings`, options.settings)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  getChannelSettings (options: { channelHandle: string, raw?: boolean }): Observable<PlayerVideoSettings> {
    let params = new HttpParams()
    if (options.raw) params = params.set('raw', 'true')
    return this.authHttp.get<PlayerVideoSettings>(`${environment.apiUrl}/api/v1/video-channels/${options.channelHandle}/player-settings`, { params })
      .pipe(catchError(() => of({})))
  }

  updateChannelSettings (options: { channelHandle: string, settings: PlayerVideoSettings }) {
    return this.authHttp.put(`${environment.apiUrl}/api/v1/video-channels/${options.channelHandle}/player-settings`, options.settings)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
