import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { ButtonComponent } from './button.component'

@Component({
  selector: 'my-delete-button',
  template: `
    <my-button
      [label]="resolvedLabel"
      [icon]="'delete'"
      [theme]="theme()"
      [disabled]="disabled()"
      [responsiveLabel]="responsiveLabel()"
      [title]="title()"
    ></my-button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, ButtonComponent ]
})
export class DeleteButtonComponent {
  readonly label = input<string>('')
  readonly theme = input<'primary' | 'secondary' | 'tertiary' | 'danger'>('secondary')
  readonly disabled = input(false, { transform: booleanAttribute })
  readonly responsiveLabel = input(false, { transform: booleanAttribute })
  readonly title = input<string>($localize`Delete`)

  get resolvedLabel () {
    const l = this.label()
    return l === '' ? $localize`Delete` : l
  }
}
