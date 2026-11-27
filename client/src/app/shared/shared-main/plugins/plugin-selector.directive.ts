import { Directive, input } from '@angular/core'

@Directive({
  selector: '[myPluginSelector]',
  standalone: true
})
export class PluginSelectorDirective {
  readonly pluginSelectorId = input<string>('')
}
