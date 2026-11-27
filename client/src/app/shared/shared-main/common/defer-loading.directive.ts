import { Directive } from '@angular/core'

@Directive({
  selector: '[myDeferLoading]',
  standalone: true
})
export class DeferLoadingDirective {}
