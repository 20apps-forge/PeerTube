import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component } from '@angular/core'

@Component({
  selector: 'my-plugin-pages',
  template: '<div class="margin-content py-4"><p class="text-muted" i18n>Plugin page</p></div>',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule ]
})
export class PluginPagesComponent {}
