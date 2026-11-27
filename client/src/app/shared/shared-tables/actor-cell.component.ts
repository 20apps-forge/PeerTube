import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ActorAvatarComponent } from '@app/shared/shared-actor-image/actor-avatar.component'
import { Actor } from '@app/shared/shared-main/account/actor.model'

@Component({
  selector: 'my-actor-cell',
  template: `
    @if (actor()) {
      <div class="d-flex align-items-center gap-2">
        @if (displayAvatar()) {
          <my-actor-avatar [actor]="actor()" [actorType]="actorType()" size="30"></my-actor-avatar>
        }
        <div>
          <a [routerLink]="actorLink" [attr.target]="target()" class="fw-medium">
            {{ actor().displayName || actor().name }}
          </a>
          @if (displayUsername()) {
            <div class="text-muted small">&#64;{{ actor().nameWithHost || actor().name }}</div>
          }
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, RouterLink, ActorAvatarComponent ]
})
export class ActorCellComponent {
  readonly actor = input<Actor>()
  readonly actorType = input<'account' | 'channel'>('account')
  readonly displayAvatar = input(false, { transform: booleanAttribute })
  readonly displayUsername = input(false, { transform: booleanAttribute })
  readonly target = input<string>()

  get actorLink () {
    const a = this.actor()
    if (!a) return [ '/' ]
    const prefix = this.actorType() === 'channel' ? '/c' : '/a'
    return [ prefix, a.nameWithHost || a.name ]
  }
}
