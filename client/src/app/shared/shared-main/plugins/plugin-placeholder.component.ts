import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-plugin-placeholder',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class PluginPlaceholderComponent {
  readonly pluginId = input<string>('')
  readonly pluginData = input<any>()
}
