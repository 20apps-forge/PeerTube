import { Injectable } from '@angular/core'
import { of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoFileTokenService {
  getVideoFileToken (_options: any) { return of({ token: '' }) }
}
