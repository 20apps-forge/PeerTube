import { Injectable } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class HorizontalMenuService {
  menuHidden = false
  buildEntries () { return [] }
  setMenuHidden (hidden: boolean) {
    this.menuHidden = hidden
  }
}
