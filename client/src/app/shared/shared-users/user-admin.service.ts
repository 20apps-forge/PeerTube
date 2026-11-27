import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestPagination, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { ResultList, User, UserCreate, UserUpdate } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { forkJoin, Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

export type UserAdmin = User

@Injectable({ providedIn: 'root' })
export class UserAdminService {
  static BASE_USERS_URL = environment.apiUrl + '/api/v1/users/'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  listUsers (options: {
    pagination: RestPagination
    sort: SortMeta
    search?: string
    blocked?: boolean
  }): Observable<ResultList<UserAdmin>> {
    let params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    if (options.search) params = params.set('search', options.search)
    if (options.blocked !== undefined) params = params.set('blocked', String(options.blocked))

    return this.authHttp.get<ResultList<UserAdmin>>(UserAdminService.BASE_USERS_URL, { params })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  addUser (user: UserCreate) {
    return this.authHttp.post(UserAdminService.BASE_USERS_URL, user)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateUser (userId: number, user: UserUpdate) {
    return this.authHttp.put(UserAdminService.BASE_USERS_URL + userId, user)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateUsers (users: UserAdmin[], user: UserUpdate) {
    return forkJoin(users.map(u => this.updateUser(u.id, user)))
  }

  unbanUsers (users: UserAdmin[]) {
    return forkJoin(users.map(u => this.authHttp.post(UserAdminService.BASE_USERS_URL + u.id + '/unblock', {})))
  }

  removeUsers (users: UserAdmin[]) {
    return forkJoin(users.map(u => this.authHttp.delete(UserAdminService.BASE_USERS_URL + u.id)))
  }
}
