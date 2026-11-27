import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { ButtonComponent } from './button.component'

@Component({
  selector: 'my-edit-button',
  template: `
    <my-button
      [label]="resolvedLabel"
      [icon]="'edit'"
      [ptRouterLink]="ptRouterLink()"
      [disabled]="disabled()"
      [responsiveLabel]="responsiveLabel()"
      [title]="title()"
    ></my-button>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, ButtonComponent ]
})
export class EditButtonComponent {
  readonly label = input<string>('')
  readonly ptRouterLink = input<any[] | string>()
  readonly disabled = input(false, { transform: booleanAttribute })
  readonly responsiveLabel = input(false, { transform: booleanAttribute })
  readonly title = input<string>($localize`Edit`)

  get resolvedLabel () {
    const l = this.label()
    return l === '' ? $localize`Edit` : l
  }
}
