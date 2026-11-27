import { Directive, HostListener, input, output } from '@angular/core'
import { Observable } from 'rxjs'

@Directive({
  selector: '[myInfiniteScroller]',
  standalone: true
})
export class InfiniteScrollerDirective {
  readonly dataObservable = input<Observable<any>>()
  readonly percentLimit = input<number>(80)
  readonly nearOfBottom = output<void>()

  @HostListener('window:scroll')
  onWindowScroll () {
    const pos = (document.documentElement.scrollTop || document.body.scrollTop) + window.innerHeight
    const max = document.documentElement.scrollHeight
    if (max > 0 && (pos / max) * 100 >= this.percentLimit()) {
      this.nearOfBottom.emit()
    }
  }
}
