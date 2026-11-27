import { AfterViewInit, Directive, ElementRef, inject, input } from '@angular/core'

@Directive({
  selector: '[myAutofocus]',
  standalone: true
})
export class AutofocusDirective implements AfterViewInit {
  private el = inject(ElementRef)
  readonly myAutofocus = input<boolean | string>(true)

  ngAfterViewInit () {
    const val = this.myAutofocus()
    if (val === false || val === 'false') return

    setTimeout(() => {
      this.el.nativeElement?.focus?.()
    }, 50)
  }
}
