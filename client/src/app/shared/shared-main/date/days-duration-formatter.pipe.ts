import { Pipe, PipeTransform } from '@angular/core'

@Pipe({ name: 'myDaysDurationFormatter', standalone: true })
export class DaysDurationFormatterPipe implements PipeTransform {
  transform (days: number): string {
    if (!days) return ''
    if (days === 1) return '1 day'
    return `${days} days`
  }
}
