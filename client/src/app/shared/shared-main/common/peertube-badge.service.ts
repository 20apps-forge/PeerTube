import { Injectable } from '@angular/core'
import { Subject } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class PeerTubeBadgeService {
  unreadNotifications$ = new Subject<number>()
  updateBadge (_count: number) {}
  getRandomBadge (_prefix: string, _value: string): string {
    return 'badge-secondary'
  }
}
