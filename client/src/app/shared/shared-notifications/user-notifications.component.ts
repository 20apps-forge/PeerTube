import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, OnDestroy, OnInit, output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ComponentPagination } from '@app/core'
import { UserNotificationService } from '@app/shared/shared-main/users/user-notification.service'
import { FromNowPipe } from '@app/shared/shared-main/date/from-now.pipe'
import { UserNotification } from '@peertube/peertube-models'
import { Observable, Subscription } from 'rxjs'

@Component({
  selector: 'my-user-notifications',
  template: `
    <div class="list-group list-group-flush">
      @if (notifications.length === 0) {
        <div class="p-3 text-muted small" i18n>No notifications yet.</div>
      }
      @for (notification of notifications; track notification.id) {
        <div class="list-group-item d-flex justify-content-between align-items-start" [class.fw-semibold]="!notification.read">
          <div>
            <div>{{ getLabel(notification) }}</div>
            <div class="text-muted small">{{ notification.createdAt | myFromNow }}</div>
          </div>
          @if (!notification.read) {
            <button type="button" class="btn btn-sm btn-link" (click)="markAsRead(notification)" i18n>Mark as read</button>
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, FromNowPipe ]
})
export class UserNotificationsComponent implements OnInit, OnDestroy {
  private userNotificationService = inject(UserNotificationService)

  readonly inPopup = input(false, { transform: booleanAttribute })
  readonly ignoreLoadingBar = input(false, { transform: booleanAttribute })
  readonly infiniteScroll = input(true, { transform: booleanAttribute })
  readonly itemsPerPage = input<number>(20)
  readonly markAllAsReadSubject = input<Observable<boolean>>()
  readonly userNotificationReload = input<Observable<boolean>>()

  readonly notificationsLoaded = output<UserNotification[]>()

  notifications: UserNotification[] = []
  private subs: Subscription[] = []

  ngOnInit () {
    this.loadNotifications()

    const markAll = this.markAllAsReadSubject()
    if (markAll) {
      this.subs.push(markAll.subscribe(() => {
        this.userNotificationService.markAllAsRead().subscribe(() => {
          this.notifications = this.notifications.map(n => ({ ...n, read: true }))
        })
      }))
    }

    const reload = this.userNotificationReload()
    if (reload) {
      this.subs.push(reload.subscribe(() => this.loadNotifications()))
    }
  }

  ngOnDestroy () {
    this.subs.forEach(s => s.unsubscribe())
  }

  loadNotifications () {
    const pagination: ComponentPagination = { currentPage: 1, itemsPerPage: this.itemsPerPage() }
    this.userNotificationService.listNotifications({ pagination }).subscribe(res => {
      this.notifications = res.data || []
      this.notificationsLoaded.emit(this.notifications)
    })
  }

  markAsRead (notification: UserNotification) {
    this.userNotificationService.markAsRead([ notification.id ]).subscribe(() => {
      notification.read = true
    })
  }

  markAllAsRead () {
    this.userNotificationService.markAllAsRead().subscribe(() => {
      this.notifications = this.notifications.map(n => ({ ...n, read: true }))
    })
  }

  changeSortColumn (_sort?: string) {
    this.loadNotifications()
  }

  getLabel (notification: UserNotification): string {
    return notification.video?.name || notification.comment?.video?.name || $localize`New notification`
  }
}
