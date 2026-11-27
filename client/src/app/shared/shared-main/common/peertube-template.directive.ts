import { Directive, TemplateRef, inject, input } from '@angular/core'

@Directive({
  selector: 'ng-template[ptTemplate]',
  standalone: true
})
export class PeerTubeTemplateDirective {
  readonly template = inject(TemplateRef)
  readonly ptTemplate = input<string>('')
  readonly name = input<string>('')
}
