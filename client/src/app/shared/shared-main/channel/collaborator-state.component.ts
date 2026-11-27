import { ChangeDetectionStrategy, Component, input } from '@angular/core'

@Component({
  selector: 'my-collaborator-state',
  template: `<span class="badge bg-secondary">{{ state()?.label || 'Active' }}</span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class CollaboratorStateComponent {
  readonly state = input<any>()
}
