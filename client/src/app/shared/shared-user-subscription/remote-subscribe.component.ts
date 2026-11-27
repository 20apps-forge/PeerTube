import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'my-remote-subscribe',
  template: `
    <div class="input-group input-group-sm">
      <input type="text" class="form-control" [(ngModel)]="remoteAccount" placeholder="user@instance.tld" />
      <button type="button" class="peertube-button primary-button" i18n>Interact</button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class RemoteSubscribeComponent {
  readonly interact = input(false, { transform: booleanAttribute })
  readonly uri = input<string>('')
  remoteAccount = ''
}
