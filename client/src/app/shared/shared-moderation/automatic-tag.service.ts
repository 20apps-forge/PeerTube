import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { AutomaticTagAvailableType } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class AutomaticTagService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  listAvailable (options: { accountName?: string } = {}): Observable<{
    available: Array<{ name: string, type: AutomaticTagAvailableType }>
  }> {
    const url = options.accountName
      ? `${environment.apiUrl}/api/v1/accounts/${options.accountName}/automatic-tags/available`
      : `${environment.apiUrl}/api/v1/server/automatic-tags/available`
    return this.authHttp.get<{ available: Array<{ name: string, type: AutomaticTagAvailableType }> }>(url)
      .pipe(catchError(() => of({ available: [] })))
  }

  getCommentPolicies (options: { accountName?: string } = {}): Observable<{ review: string[] }> {
    const url = options.accountName
      ? `${environment.apiUrl}/api/v1/accounts/${options.accountName}/automatic-tags/policies/comments`
      : `${environment.apiUrl}/api/v1/server/automatic-tags/policies/comments`
    return this.authHttp.get<{ review: string[] }>(url)
      .pipe(catchError(() => of({ review: [] })))
  }

  updateCommentPolicies (options: { accountName?: string, review: string[] }) {
    const url = options.accountName
      ? `${environment.apiUrl}/api/v1/accounts/${options.accountName}/automatic-tags/policies/comments`
      : `${environment.apiUrl}/api/v1/server/automatic-tags/policies/comments`
    return this.authHttp.put(url, { review: options.review })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  getServerAutomaticTagAvailable () {
    return this.listAvailable()
  }

  getServerVideoPolicies (): Observable<{ autoBlock: string[]; [key: string]: any }> {
    return of({ autoBlock: [] })
  }

  updateServerVideoPolicies (_policies: { autoBlock: string[] }) {
    return of({})
  }
}
