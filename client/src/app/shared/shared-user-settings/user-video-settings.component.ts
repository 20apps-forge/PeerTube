import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier, User, UserService } from '@app/core'
import { Observable } from 'rxjs'

@Component({
  selector: 'my-user-video-settings',
  template: `
    <div class="form-check mb-2">
      <input id="autoPlayVideo" type="checkbox" class="form-check-input" [(ngModel)]="autoPlayVideo" (ngModelChange)="onUpdate()" />
      <label for="autoPlayVideo" class="form-check-label" i18n>Autoplay videos</label>
    </div>
    <div class="form-check mb-2">
      <input id="p2pEnabled" type="checkbox" class="form-check-input" [(ngModel)]="p2pEnabled" (ngModelChange)="onUpdate()" />
      <label for="p2pEnabled" class="form-check-label" i18n>Enable P2P playback</label>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class UserVideoSettingsComponent implements OnInit {
  private userService = inject(UserService)
  private notifier = inject(Notifier)

  readonly user = input<User>()
  readonly userInformationLoaded = input<Observable<boolean>>()
  readonly reactiveUpdate = input(false, { transform: booleanAttribute })
  readonly notifyOnUpdate = input(false, { transform: booleanAttribute })

  autoPlayVideo = false
  p2pEnabled = true

  ngOnInit () {
    const u = this.user()
    if (u) {
      this.autoPlayVideo = Boolean(u.autoPlayVideo)
      this.p2pEnabled = u.p2pEnabled !== false
    }
  }

  onUpdate () {
    if (this.reactiveUpdate()) {
      this.userService.updateMyAnonymousProfile({
        autoPlayVideo: this.autoPlayVideo,
        p2pEnabled: this.p2pEnabled
      })
      if (this.notifyOnUpdate()) this.notifier.success($localize`Settings updated`)
    }
  }
}
