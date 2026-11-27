import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPagination, RestExtractor, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { ResultList, Video as VideoServer } from '@peertube/peertube-models'
import { Observable } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Video } from '../video/video.model'

@Injectable({ providedIn: 'root' })
export class UserHistoryService {
  static BASE_USERS_HISTORY_URL = environment.apiUrl + '/api/v1/users/me/history/videos'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  list (pagination: ComponentPagination, search?: string): Observable<ResultList<Video>> {
    const apiPagination = this.restService.componentPaginationToRestPagination(pagination)
    let params = this.restService.addRestGetParams(new HttpParams(), apiPagination, '-updatedAt')
    if (search) params = params.set('search', search)

    return this.authHttp.get<ResultList<VideoServer>>(UserHistoryService.BASE_USERS_HISTORY_URL, { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(v => new Video(v))
        })),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  deleteElement (video: Video) {
    return this.authHttp.delete(UserHistoryService.BASE_USERS_HISTORY_URL + '/' + video.id)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  clearAll () {
    return this.authHttp.post(UserHistoryService.BASE_USERS_HISTORY_URL + '/remove', {})
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
