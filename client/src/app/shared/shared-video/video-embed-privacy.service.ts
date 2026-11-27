import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { Observable, of } from 'rxjs'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class VideoEmbedPrivacyService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  getPrivacy (options: { videoId: string | number }): Observable<any> {
    return this.authHttp.get(`${environment.apiUrl}/api/v1/videos/${options.videoId}/embed-privacy`)
      .pipe(catchError(() => of({ allowList: [] })))
  }

  updatePrivacy (options: { videoId: string | number, settings: any }) {
    return this.authHttp.put(`${environment.apiUrl}/api/v1/videos/${options.videoId}/embed-privacy`, options.settings)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
