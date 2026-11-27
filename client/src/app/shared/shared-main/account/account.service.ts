import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestService } from '@app/core'
import { Account as AccountServerModel, ResultList } from '@peertube/peertube-models'
import { Subject } from 'rxjs'
import { catchError, map, tap } from 'rxjs/operators'
import { environment } from '../../../../environments/environment'
import { Account } from './account.model'

@Injectable({ providedIn: 'root' })
export class AccountService {
  private http = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  static BASE_ACCOUNTS_URL = environment.apiUrl + '/api/v1/accounts/'

  accountLoaded = new Subject<Account>()

  getAccount (name: string) {
    return this.http.get<AccountServerModel>(AccountService.BASE_ACCOUNTS_URL + encodeURIComponent(name))
      .pipe(
        map(res => new Account(res)),
        tap(acc => this.accountLoaded.next(acc)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  getAccountFollowers (name: string, pagination: any, sort?: any, search?: string) {
    let params = this.restService.addRestGetParams(new HttpParams(), pagination, sort)
    if (search) params = params.set('search', search)
    return this.http.get<ResultList<any>>(`${AccountService.BASE_ACCOUNTS_URL}${encodeURIComponent(name)}/followers`, { params })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  listAccounts (options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<AccountServerModel>>(AccountService.BASE_ACCOUNTS_URL, { params })
      .pipe(
        map(res => ({ total: res.total, data: res.data.map(a => new Account(a)) })),
        catchError(err => this.restExtractor.handleError(err))
      )
  }
}
