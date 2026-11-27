import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, input } from '@angular/core'
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'
import { GlobalIconComponent, GlobalIconName } from '../../shared-icons/global-icon.component'

export interface DropdownAction<T = any, _U = any> {
  label?: string
  description?: string
  title?: string
  iconName?: GlobalIconName
  handler?: (entry: T) => void
  isHeader?: boolean
  isDisplayed?: (entry: T) => boolean
  isDisabled?: (entry: T) => boolean
  linkBuilder?: (entry: T) => string[]
  queryParamsBuilder?: (entry: T) => Record<string, any>
  class?: string[]
}

@Component({
  selector: 'my-action-dropdown',
  template: `
    <div ngbDropdown class="d-inline-block" container="body">
      <button type="button" class="btn btn-sm tertiary-button" ngbDropdownToggle>
        <my-global-icon [iconName]="buttonIcon() || 'more-vertical'" style="width: 18px; height: 18px;"></my-global-icon>
      </button>
      <div ngbDropdownMenu>
        @for (action of actions(); track $index) {
          @if (!action.isDisplayed || action.isDisplayed(entry())) {
            @if (action.isHeader) {
              <h6 class="dropdown-header">{{ action.label }}</h6>
            } @else {
              <button ngbDropdownItem type="button" (click)="action.handler && action.handler(entry())">
                @if (action.iconName) {
                  <my-global-icon [iconName]="action.iconName" style="width: 16px; height: 16px;" class="me-2"></my-global-icon>
                }
                {{ action.label }}
              </button>
            }
          }
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ CommonModule, NgbDropdownModule, GlobalIconComponent ]
})
export class ActionDropdownComponent {
  readonly actions = input<DropdownAction[]>([])
  readonly entry = input<any>()
  readonly buttonIcon = input<GlobalIconName>('more-vertical')
  readonly buttonSize = input<string>('normal')
  readonly buttonStyled = input<boolean>(true)
  readonly label = input<string>('')
  readonly placement = input<string>('bottom-right')
  readonly theme = input<string>('tertiary')
}
