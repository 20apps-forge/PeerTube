import { Injectable } from '@angular/core'
import { of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class RedundancyService {
  listRedundancies (_options: any = {}) { return of({ total: 0, data: [] }) }
  listVideoRedundancies (_options: any = {}) { return of({ total: 0, data: [] }) }
  addVideoRedundancy (_videoId: number) { return of({}) }
  removeVideoRedundancy (_id: number) { return of({}) }
  removeVideoRedundancies (_redundancies: any[]) { return of({}) }
  updateServerRedundancy (_host: string, _enabled: boolean) { return of({}) }
  updateRedundancy (_hostOrOpts: any, _enabled?: boolean) { return of({}) }
}
