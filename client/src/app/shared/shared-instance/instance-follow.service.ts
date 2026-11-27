import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestPagination, RestService } from '@app/core'
import { AdvancedInputFilter } from '@app/shared/shared-forms/advanced-input-filter.component'
import { environment } from 'src/environments/environment'
import { ActorFollow, FollowState, ResultList } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class InstanceFollowService {
  static BASE_FOLLOWING_URL = environment.apiUrl + '/api/v1/server/following'
  static BASE_FOLLOWERS_URL = environment.apiUrl + '/api/v1/server/followers'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  listFollowers (options: {
    pagination: RestPagination
    sort: SortMeta
    state?: FollowState
    search?: string
  }): Observable<ResultList<ActorFollow>> {
    let params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    if (options.state) params = params.set('state', options.state)
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<ActorFollow>>(InstanceFollowService.BASE_FOLLOWERS_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  listSubscriptions (options: {
    pagination: RestPagination
    sort: SortMeta
    state?: FollowState
    search?: string
  }): Observable<ResultList<ActorFollow>> {
    let params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    if (options.state) params = params.set('state', options.state)
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<ActorFollow>>(InstanceFollowService.BASE_FOLLOWING_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  follow (hostsOrHandles: string[]) {
    return this.authHttp.post(InstanceFollowService.BASE_FOLLOWING_URL, { hosts: hostsOrHandles })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unfollow (follows: ActorFollow[]) {
    const first = follows[0]
    const target = first ? `${first.following.name}@${first.following.host}` : ''
    return this.authHttp.delete(InstanceFollowService.BASE_FOLLOWING_URL + '/' + encodeURIComponent(target))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  acceptFollower (follows: ActorFollow[]) {
    const first = follows[0]
    const target = first ? `${first.follower.name}@${first.follower.host}` : ''
    return this.authHttp.post(InstanceFollowService.BASE_FOLLOWERS_URL + '/' + encodeURIComponent(target) + '/accept', {})
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  rejectFollower (follows: ActorFollow[]) {
    const first = follows[0]
    const target = first ? `${first.follower.name}@${first.follower.host}` : ''
    return this.authHttp.post(InstanceFollowService.BASE_FOLLOWERS_URL + '/' + encodeURIComponent(target) + '/reject', {})
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteFollowers (follows: ActorFollow[]) {
    const first = follows[0]
    const target = first ? `${first.follower.name}@${first.follower.host}` : ''
    return this.authHttp.delete(InstanceFollowService.BASE_FOLLOWERS_URL + '/' + encodeURIComponent(target))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeFollower (follows: ActorFollow[]) {
    return this.deleteFollowers(follows)
  }

  buildFollowsListFilters (): AdvancedInputFilter[] {
    return [
      {
        title: $localize`State`,
        children: [
          { key: 'state:accepted', label: $localize`Accepted`, value: 'state:accepted' },
          { key: 'state:pending', label: $localize`Pending`, value: 'state:pending' },
          { key: 'state:rejected', label: $localize`Rejected`, value: 'state:rejected' }
        ]
      }
    ]
  }
}
