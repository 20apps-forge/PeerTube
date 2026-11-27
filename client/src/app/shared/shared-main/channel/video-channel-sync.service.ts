import { Injectable } from '@angular/core'
import { Observable, of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoChannelSyncService {
  listSyncs () { return of({ total: 0, data: [] as any[] }) }
  listByAccount (_options: any = {}) { return of({ total: 0, data: [] as any[] }) }
  createSync (_data: any) { return of({ videoChannelSync: { id: Date.now() } }) }
  create (_data: any): Observable<{ videoChannelSync: any }> { return of({ videoChannelSync: { id: Date.now() } }) }
  deleteSync (_id: number) { return of({}) }
  delete (_id: number) { return of({}) }
  triggerSync (_id: number) { return of({}) }
}
