import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input, OnInit, output } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { GlobalIconComponent } from '@app/shared/shared-icons/global-icon.component'

@Component({
  selector: 'my-simple-search-input',
  template: `
    <div class="d-flex align-items-center position-relative">
      @if (showInput) {
        <input
          type="search"
          class="form-control form-control-sm"
          [name]="name()"
          [placeholder]="placeholder()"
          [(ngModel)]="searchValue"
          (ngModelChange)="onSearch($event)"
        />
      } @else {
        <button type="button" class="btn btn-sm" [title]="iconTitle()" (click)="toggleInput()">
          <my-global-icon iconName="search"></my-global-icon>
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule, GlobalIconComponent ]
})
export class SimpleSearchInputComponent implements OnInit {
  readonly initialValue = input<string>('')
  readonly alwaysShow = input(true, { transform: booleanAttribute })
  readonly name = input<string>('search')
  readonly iconTitle = input<string>($localize`Search`)
  readonly placeholder = input<string>($localize`Search`)

  readonly searchChanged = output<string>()
  readonly inputDisplayChanged = output<boolean>()

  searchValue = ''
  displayed = false

  get showInput () {
    return this.alwaysShow() || this.displayed
  }

  ngOnInit () {
    this.searchValue = this.initialValue() || ''
  }

  toggleInput () {
    this.displayed = !this.displayed
    this.inputDisplayChanged.emit(this.displayed)
  }

  onSearch (value: string) {
    this.searchChanged.emit(value)
  }
}
