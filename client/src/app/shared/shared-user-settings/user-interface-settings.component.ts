import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Notifier, User, UserService } from '@app/core'
import { Observable } from 'rxjs'

@Component({
  selector: 'my-user-interface-settings',
  template: `
    <div class="form-group mb-3">
      <label class="form-label" i18n>Theme</label>
      <select class="form-select" [(ngModel)]="selectedTheme" (ngModelChange)="onThemeChange($event)">
        @for (t of themes; track t.id) {
          <option [value]="t.id">{{ t.label }}</option>
        }
      </select>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class UserInterfaceSettingsComponent implements OnInit {
  private userService = inject(UserService)
  private notifier = inject(Notifier)

  readonly user = input<User>()
  readonly userInformationLoaded = input<Observable<boolean>>()
  readonly reactiveUpdate = input(false, { transform: booleanAttribute })
  readonly notifyOnUpdate = input(false, { transform: booleanAttribute })

  selectedTheme = 'instance-default'
  themes = [
    { id: 'instance-default', label: $localize`Instance default` },
    { id: 'peertube-core-light-beige', label: $localize`Light (Beige)` },
    { id: 'peertube-core-dark-brown', label: $localize`Dark (Brown)` }
  ]

  ngOnInit () {
    const u = this.user()
    if (u?.theme) this.selectedTheme = u.theme
  }

  onThemeChange (theme: string) {
    if (this.reactiveUpdate()) {
      this.userService.updateMyAnonymousProfile({ theme })
      if (this.notifyOnUpdate()) this.notifier.success($localize`Settings updated`)
    }
  }
}
