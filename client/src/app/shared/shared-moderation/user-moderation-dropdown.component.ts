import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core'
import { DropdownAction, ActionDropdownComponent } from '@app/shared/shared-main/buttons/action-dropdown.component'
import { Account } from '@app/shared/shared-main/account/account.model'
import { User } from '@peertube/peertube-models'

export type AccountMutedStatus = any
export type UserModerationDisplayType = any

@Component({
  selector: 'my-user-moderation-dropdown',
  template: `
    @if (prependActions()?.length) {
      <my-action-dropdown [entry]="account() || user()" [actions]="[prependActions()]"></my-action-dropdown>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, ActionDropdownComponent ]
})
export class UserModerationDropdownComponent {
  readonly account = input<Account>()
  readonly user = input<User>()
  readonly prependActions = input<DropdownAction<any>[]>([])
  readonly buttonSize = input<'small' | 'normal'>('normal')
  readonly placement = input<string>('bottom auto')
  readonly userChanged = output<void>()
}
