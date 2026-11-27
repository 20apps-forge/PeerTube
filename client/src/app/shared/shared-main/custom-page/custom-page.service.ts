import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { of } from 'rxjs'
import { catchError } from 'rxjs/operators'
import { environment } from '../../../../environments/environment'

@Injectable({ providedIn: 'root' })
export class CustomPageService {
  private http = inject(HttpClient)

  getInstanceHomepage () {
    return this.http.get<{ content: string }>(environment.apiUrl + '/api/v1/custom-pages/homepage/instance')
      .pipe(catchError(() => of({ content: '' })))
  }

  updateInstanceHomepage (content: string) {
    return this.http.put(environment.apiUrl + '/api/v1/custom-pages/homepage/instance', { content })
  }
}
