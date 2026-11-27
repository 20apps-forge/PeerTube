import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { BulkRemoveCommentsOfBody } from '@peertube/peertube-models'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class BulkService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  removeCommentsOf (body: BulkRemoveCommentsOfBody) {
    return this.authHttp.post(`${environment.apiUrl}/api/v1/bulk/remove-comments-of`, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
