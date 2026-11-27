import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input } from '@angular/core'
import { Notifier } from '@app/core'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'

@Component({
  selector: 'my-copy-button',
  template: `
    <button
      type="button"
      class="btn peertube-button grey-button d-inline-flex align-items-center"
      [class.input-group-text]="isInputGroup()"
      [attr.title]="title()"
      (click)="copy()"
    >
      <my-global-icon iconName="copy"></my-global-icon>
      <ng-content></ng-content>
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, GlobalIconComponent ]
})
export class CopyButtonComponent {
  private notifier = inject(Notifier)

  readonly value = input<string>('')
  readonly notification = input<string>($localize`Copied to clipboard`)
  readonly title = input<string>($localize`Copy`)
  readonly isInputGroup = input(false, { transform: booleanAttribute })

  async copy () {
    try {
      await navigator.clipboard.writeText(this.value() || '')
      this.notifier.success(this.notification() || $localize`Copied to clipboard`)
    } catch {
      this.notifier.info(this.notification() || $localize`Copied`)
    }
  }
}
