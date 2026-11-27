import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { Account } from '@app/shared/shared-main/account/account.model'
import { environment } from 'src/environments/environment'
import { AccountSummary, BlockStatus } from '@peertube/peertube-models'
import { forkJoin, Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

export const BlocklistComponentType = {
  Instance: 'admin',
  Account: 'user',
  User: 'user'
} as const
export type BlocklistComponentType = typeof BlocklistComponentType[keyof typeof BlocklistComponentType]

type AccountArg = Account | AccountSummary | string

function accountToName (account: AccountArg): string {
  if (typeof account === 'string') return account
  return (account as Account).nameWithHost || `${account.name}@${account.host}`
}

@Injectable({ providedIn: 'root' })
export class BlocklistService {
  static BASE_BLOCKLIST_URL = environment.apiUrl + '/api/v1/blocklist/'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  getStatus (options: { accounts?: string[], hosts?: string[] }): Observable<BlockStatus> {
    let params = new HttpParams()
    for (const a of options.accounts || []) params = params.append('accounts', a)
    for (const h of options.hosts || []) params = params.append('hosts', h)

    return this.authHttp.get<BlockStatus>(BlocklistService.BASE_BLOCKLIST_URL + 'status', { params })
      .pipe(catchError(() => of({ accounts: {}, hosts: {} })))
  }

  blockAccountByInstance (accounts: AccountArg[]) {
    if (!accounts.length) return of([])
    return forkJoin(accounts.map(account =>
      this.authHttp.post(`${environment.apiUrl}/api/v1/server/blocklist/accounts`, { accountName: accountToName(account) })
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unblockAccountByInstance (accounts: AccountArg[]) {
    if (!accounts.length) return of([])
    return forkJoin(accounts.map(account =>
      this.authHttp.delete(`${environment.apiUrl}/api/v1/server/blocklist/accounts/${encodeURIComponent(accountToName(account))}`)
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  blockAccountByUser (accounts: AccountArg[]) {
    if (!accounts.length) return of([])
    return forkJoin(accounts.map(account =>
      this.authHttp.post(`${environment.apiUrl}/api/v1/users/me/blocklist/accounts`, { accountName: accountToName(account) })
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unblockAccountByUser (accounts: AccountArg[]) {
    if (!accounts.length) return of([])
    return forkJoin(accounts.map(account =>
      this.authHttp.delete(`${environment.apiUrl}/api/v1/users/me/blocklist/accounts/${encodeURIComponent(accountToName(account))}`)
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  blockServerByInstance (hosts: string[]) {
    if (!hosts.length) return of([])
    return forkJoin(hosts.map(host =>
      this.authHttp.post(`${environment.apiUrl}/api/v1/server/blocklist/servers`, { host })
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unblockServerByInstance (hosts: string[]) {
    if (!hosts.length) return of([])
    return forkJoin(hosts.map(host =>
      this.authHttp.delete(`${environment.apiUrl}/api/v1/server/blocklist/servers/${encodeURIComponent(host)}`)
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  blockServerByUser (hosts: string[]) {
    if (!hosts.length) return of([])
    return forkJoin(hosts.map(host =>
      this.authHttp.post(`${environment.apiUrl}/api/v1/users/me/blocklist/servers`, { host })
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  unblockServerByUser (hosts: string[]) {
    if (!hosts.length) return of([])
    return forkJoin(hosts.map(host =>
      this.authHttp.delete(`${environment.apiUrl}/api/v1/users/me/blocklist/servers/${encodeURIComponent(host)}`)
    )).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  listBlocklistSubscriptions (_options: any = {}) {
    return of({ total: 0, data: [] })
  }

  addBlocklistSubscription (_url: string) {
    return of({})
  }

  removeBlocklistSubscription (_id: number) {
    return of({})
  }
}
