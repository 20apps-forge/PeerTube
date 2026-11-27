import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestPagination, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { ResultList, VideoBlacklist, VideoBlacklistType_Type } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { forkJoin, Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class VideoBlockService {
  static BASE_VIDEO_BLOCKLIST_URL = environment.apiUrl + '/api/v1/videos/blacklist'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  listBlocks (options: {
    pagination: RestPagination
    sort: SortMeta
    type?: VideoBlacklistType_Type
    search?: string
  }): Observable<ResultList<VideoBlacklist>> {
    let params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    if (options.type !== undefined) params = params.set('type', String(options.type))
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<VideoBlacklist>>(VideoBlockService.BASE_VIDEO_BLOCKLIST_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  blockVideos (videos: Array<{ id?: number, videoId?: number, reason?: string, unfederate?: boolean }>) {
    return forkJoin(videos.map(v => {
      const id = v.videoId ?? v.id
      return this.authHttp.post(`${environment.apiUrl}/api/v1/videos/${id}/blacklist`, {
        reason: v.reason,
        unfederate: v.unfederate
      })
    })).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unblockVideos (videoIds: number[]) {
    return forkJoin(videoIds.map(id =>
      this.authHttp.delete(`${environment.apiUrl}/api/v1/videos/${id}/blacklist`)
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateBlock (videoId: number, body: { reason?: string, type?: VideoBlacklistType_Type }) {
    return this.authHttp.put(`${environment.apiUrl}/api/v1/videos/${videoId}/blacklist`, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
