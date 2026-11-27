import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestPagination, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { AbuseMessage, AbuseStateType, AbuseUpdate, AdminAbuse, ResultList, UserAbuse } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { forkJoin, Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class AbuseService {
  static BASE_ABUSES_URL = environment.apiUrl + '/api/v1/abuses/'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  getPredefinedReasons (_target: 'video' | 'account' | 'comment' | 'all' = 'all') {
    return [
      { id: 'violentOrRepulsive', label: $localize`Violent or repulsive` },
      { id: 'hatefulOrAbusive', label: $localize`Hateful or abusive` },
      { id: 'spamOrMisleading', label: $localize`Spam or misleading` },
      { id: 'privacy', label: $localize`Privacy` },
      { id: 'rights', label: $localize`Rights / copyright` },
      { id: 'serverRules', label: $localize`Server rules violation` },
      { id: 'thumbnails', label: $localize`Inappropriate thumbnail` },
      { id: 'captions', label: $localize`Inappropriate captions` }
    ]
  }

  listAdminAbuses (options: {
    pagination: RestPagination
    sort: SortMeta
    state?: AbuseStateType
    videoIs?: string
    predefinedReason?: string
    searchReporter?: string
    searchReportee?: string
    [key: string]: any
  }): Observable<ResultList<AdminAbuse>> {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.authHttp.get<ResultList<AdminAbuse>>(AbuseService.BASE_ABUSES_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  listUserAbuses (options: {
    pagination: RestPagination
    sort: SortMeta
    [key: string]: any
  }): Observable<ResultList<UserAbuse>> {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.authHttp.get<ResultList<UserAbuse>>(environment.apiUrl + '/api/v1/users/me/abuses', { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  reportVideo (body: any) {
    return this.authHttp.post(AbuseService.BASE_ABUSES_URL, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  reportComment (body: any) {
    return this.authHttp.post(AbuseService.BASE_ABUSES_URL, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  reportAccount (body: any) {
    return this.authHttp.post(AbuseService.BASE_ABUSES_URL, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateAbuse (abuses: Array<{ id: number }>, update: AbuseUpdate) {
    return forkJoin(abuses.map(a => this.authHttp.put(AbuseService.BASE_ABUSES_URL + a.id, update)))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeAbuse (abuses: Array<{ id: number }>) {
    return forkJoin(abuses.map(a => this.authHttp.delete(AbuseService.BASE_ABUSES_URL + a.id)))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  listAbuseMessages (abuse: { id: number }): Observable<ResultList<AbuseMessage>> {
    return this.authHttp.get<ResultList<AbuseMessage>>(AbuseService.BASE_ABUSES_URL + abuse.id + '/messages')
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  addAbuseMessage (abuse: { id: number }, message: string) {
    return this.authHttp.post(AbuseService.BASE_ABUSES_URL + abuse.id + '/messages', { message })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteAbuseMessage (abuse: { id: number }, msg: { id: number }) {
    return this.authHttp.delete(AbuseService.BASE_ABUSES_URL + abuse.id + '/messages/' + msg.id)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
