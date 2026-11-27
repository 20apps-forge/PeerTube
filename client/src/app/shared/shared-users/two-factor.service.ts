import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor } from '@app/core'
import { environment } from 'src/environments/environment'
import { TwoFactorEnableResult } from '@peertube/peertube-models'
import { catchError } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class TwoFactorService {
  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)

  requestTwoFactor (options: { userId: number, currentPassword: string }) {
    const url = `${environment.apiUrl}/api/v1/users/${options.userId}/two-factor/request`
    return this.authHttp.post<{ otpRequest: TwoFactorEnableResult }>(url, { currentPassword: options.currentPassword })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  confirmTwoFactorRequest (options: { userId: number, requestToken: string, otpToken: string }) {
    const url = `${environment.apiUrl}/api/v1/users/${options.userId}/two-factor/confirm-request`
    return this.authHttp.post(url, { requestToken: options.requestToken, otpToken: options.otpToken })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  disableTwoFactor (options: { userId: number, currentPassword?: string }) {
    const url = `${environment.apiUrl}/api/v1/users/${options.userId}/two-factor/disable`
    return this.authHttp.post(url, { currentPassword: options.currentPassword })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }
}
