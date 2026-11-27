import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { LiveVideo, LiveVideoCreate, LiveVideoSession, LiveVideoUpdate, ResultList } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class LiveVideoService {
  static BASE_LIVE_VIDEO_URL = environment.apiUrl + '/api/v1/videos/live'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  getVideoLive (videoId: string | number, _videoPassword?: string): Observable<LiveVideo> {
    return this.authHttp.get<LiveVideo>(`${LiveVideoService.BASE_LIVE_VIDEO_URL}/${videoId}`)
      .pipe(catchError(() => of({
        rtmpUrl: 'rtmp://localhost/live',
        rtmpsUrl: '',
        streamKey: 'demo-stream-key',
        saveReplay: false,
        permanentLive: false,
        latencyMode: 1
      } as LiveVideo)))
  }

  goLive (videoLive: LiveVideoCreate): Observable<{ video: { id: number, shortUUID: string, uuid: string } }> {
    return this.authHttp.post<{ video: { id: number, shortUUID: string, uuid: string } }>(LiveVideoService.BASE_LIVE_VIDEO_URL, videoLive)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateLive (videoId: string | number, liveUpdate: LiveVideoUpdate) {
    return this.authHttp.put(`${LiveVideoService.BASE_LIVE_VIDEO_URL}/${videoId}`, liveUpdate)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  listSessions (videoId: string | number): Observable<ResultList<LiveVideoSession>> {
    return this.authHttp.get<ResultList<LiveVideoSession>>(`${LiveVideoService.BASE_LIVE_VIDEO_URL}/${videoId}/sessions`)
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  findLiveSessionFromVOD (_videoId: string | number): Observable<LiveVideoSession | undefined> {
    return of(undefined)
  }
}
