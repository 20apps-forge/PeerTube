import { Injectable } from '@angular/core'
import { VideoPassword } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoPasswordService {
  listVideoPasswords (_videoId: number | string, _pagination?: any) { return of({ total: 0, data: [] as VideoPassword[] }) }
  getVideoPasswords (_options: { videoUUID: string }): Observable<VideoPassword[]> { return of([]) }
  updateVideoPasswords (_videoId: number | string, _passwords: string[]) { return of({}) }
}
