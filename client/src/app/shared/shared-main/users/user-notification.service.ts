import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPagination, RestExtractor, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { ResultList, UserNotification, UserNotificationSetting } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError, map } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class UserNotificationService {
  static BASE_NOTIFICATION_URL = environment.apiUrl + '/api/v1/users/me/notifications'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  listNotifications (options: {
    pagination: ComponentPagination
    unreadOnly?: boolean
  }): Observable<ResultList<UserNotification>> {
    const apiPagination = this.restService.componentPaginationToRestPagination(options.pagination)
    let params = this.restService.addRestGetParams(new HttpParams(), apiPagination, '-createdAt')
    if (options.unreadOnly !== undefined) params = params.set('unread', String(options.unreadOnly))

    return this.authHttp.get<ResultList<UserNotification>>(UserNotificationService.BASE_NOTIFICATION_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  countUnreadNotifications (): Observable<number> {
    return this.listNotifications({
      pagination: { currentPage: 1, itemsPerPage: 0 },
      unreadOnly: true
    }).pipe(map(res => res.total || 0))
  }

  markAsRead (ids: number[]) {
    return this.authHttp.post(UserNotificationService.BASE_NOTIFICATION_URL + '/read', { ids })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  markAllAsRead () {
    return this.authHttp.post(UserNotificationService.BASE_NOTIFICATION_URL + '/read-all', {})
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateNotificationSettings (settings: UserNotificationSetting) {
    return this.authHttp.put(environment.apiUrl + '/api/v1/users/me/notification-settings', settings)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
