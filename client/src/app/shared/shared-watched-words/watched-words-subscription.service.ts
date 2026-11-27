import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { environment } from 'src/environments/environment'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class WatchedWordsSubscriptionService {
  private authHttp = inject(HttpClient)

  listSubscriptions (): Observable<any> {
    return this.authHttp.get(`${environment.apiUrl}/api/v1/server/watched-words/subscriptions`)
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }
}
