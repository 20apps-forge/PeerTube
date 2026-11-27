import { inject, Injectable } from '@angular/core'
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router'

@Injectable({ providedIn: 'root' })
export class ActorRedirectGuard implements CanActivate {
  private router = inject(Router)

  canActivate (route: ActivatedRouteSnapshot) {
    const actorName = route.params['actorName']
    if (actorName) {
      return this.router.createUrlTree([ '/a', actorName ])
    }
    return true
  }
}
