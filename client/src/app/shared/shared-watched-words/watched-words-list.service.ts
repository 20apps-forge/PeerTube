import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class WatchedWordsListService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  listAccountLists (accountName: string): Observable<any> {
    return this.authHttp.get(`${environment.apiUrl}/api/v1/accounts/${accountName}/watched-words/lists`)
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  listServerLists (): Observable<any> {
    return this.authHttp.get(`${environment.apiUrl}/api/v1/server/watched-words/lists`)
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }
}
