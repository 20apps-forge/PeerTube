import { Pipe, PipeTransform } from '@angular/core'
import { secondsToTime } from '@peertube/peertube-core-utils'

@Pipe({ name: 'myTimeDurationFormatter', standalone: true })
export class TimeDurationFormatterPipe implements PipeTransform {
  transform (value: number): string {
    return secondsToTime(value)
  }
}
