import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPagination, ComponentPaginationLight, RestExtractor, RestPagination, RestService } from '@app/core'
import { Account } from '@app/shared/shared-main/account/account.model'
import { VideoChannel } from '@app/shared/shared-main/channel/video-channel.model'
import { Video } from '@app/shared/shared-main/video/video.model'
import { environment } from 'src/environments/environment'
import { ActorFollow, ResultList, Video as VideoServer, VideoChannel as VideoChannelServer } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { Observable, of } from 'rxjs'
import { catchError, map } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class UserSubscriptionService {
  static BASE_USER_SUBSCRIPTIONS_URL = environment.apiUrl + '/api/v1/users/me/subscriptions'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  getUserSubscriptionVideos (options: {
    videoPagination: ComponentPaginationLight
    skipCount?: boolean
    [key: string]: any
  }): Observable<ResultList<Video>> {
    const apiPagination = this.restService.componentToRestPagination(options.videoPagination)
    let params = this.restService.addRestGetParams(new HttpParams(), apiPagination, options.sort || '-publishedAt')
    if (options.skipCount) params = params.set('skipCount', 'true')

    return this.authHttp.get<ResultList<VideoServer>>(UserSubscriptionService.BASE_USER_SUBSCRIPTIONS_URL + '/videos', { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(v => new Video(v))
        })),
        catchError(() => of({ total: 0, data: [] }))
      )
  }

  listSubscriptions (options: {
    pagination: any
    search?: string
    sort?: SortMeta | string
  }): Observable<ResultList<VideoChannel>> {
    const apiPagination = options.pagination?.currentPage !== undefined
      ? this.restService.componentToRestPagination(options.pagination)
      : (options.pagination as RestPagination)
    let params = this.restService.addRestGetParams(new HttpParams(), apiPagination, options.sort || '-createdAt')
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<VideoChannelServer>>(UserSubscriptionService.BASE_USER_SUBSCRIPTIONS_URL, { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(c => new VideoChannel(c))
        })),
        catchError(() => of({ total: 0, data: [] }))
      )
  }

  listFollowers (options: {
    pagination: ComponentPagination | RestPagination
    sort?: SortMeta | string
    actorType?: string
    search?: string
    nameWithHost?: string
    channel?: string
  }): Observable<ResultList<ActorFollow>> {
    const apiPagination = 'currentPage' in options.pagination
      ? this.restService.componentToRestPagination(options.pagination)
      : options.pagination
    const params = this.restService.addRestGetParams(new HttpParams(), apiPagination, options.sort || '-createdAt')
    return this.authHttp.get<ResultList<ActorFollow>>(environment.apiUrl + '/api/v1/users/me/followers', { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  doesUserFollowChannels (uris: string[]): Observable<Record<string, boolean>> {
    if (!uris || uris.length === 0) return of({})
    let params = new HttpParams()
    for (const uri of uris) params = params.append('uris', uri)

    return this.authHttp.get<Record<string, boolean>>(UserSubscriptionService.BASE_USER_SUBSCRIPTIONS_URL + '/exist', { params })
      .pipe(catchError(() => of({})))
  }

  addSubscription (uri: string) {
    return this.authHttp.post(UserSubscriptionService.BASE_USER_SUBSCRIPTIONS_URL, { uri })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteSubscription (uri: string) {
    return this.authHttp.delete(UserSubscriptionService.BASE_USER_SUBSCRIPTIONS_URL + '/' + encodeURIComponent(uri))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
