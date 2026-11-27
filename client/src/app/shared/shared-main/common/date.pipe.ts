import { Pipe, PipeTransform } from '@angular/core'

@Pipe({ name: 'ptDate', standalone: true })
export class PTDatePipe implements PipeTransform {
  transform (value: string | Date | number, format = 'medium'): string {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return String(value)
    if (format === 'shortDate') return date.toLocaleDateString()
    return date.toLocaleString()
  }
}
