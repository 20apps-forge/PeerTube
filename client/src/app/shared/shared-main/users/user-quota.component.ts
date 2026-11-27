import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core'
import { AuthService } from '@app/core'
import { BytesPipe } from '../common/bytes.pipe'

@Component({
  selector: 'my-user-quota',
  template: `
    @if (quotaTotal !== undefined && quotaTotal > 0) {
      <div class="my-2">
        <div class="d-flex justify-content-between small mb-1">
          <span i18n>Video quota</span>
          <span>{{ quotaUsed | myBytes }} / {{ quotaTotal | myBytes }}</span>
        </div>
        <div class="progress" style="height: 6px;">
          <div class="progress-bar" [style.width.%]="percent"></div>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, BytesPipe ]
})
export class UserQuotaComponent implements OnInit {
  private authService = inject(AuthService)
  quotaUsed = 0
  quotaTotal = -1

  ngOnInit () {
    const user = this.authService.getUser()
    if (user) {
      this.quotaTotal = user.videoQuota ?? -1
      this.quotaUsed = user.videoQuotaUsed ?? 0
    }
  }

  get percent () {
    if (!this.quotaTotal || this.quotaTotal <= 0) return 0
    return Math.min(100, Math.round((this.quotaUsed / this.quotaTotal) * 100))
  }
}
