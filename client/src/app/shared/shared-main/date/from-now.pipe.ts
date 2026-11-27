import { Pipe, PipeTransform } from '@angular/core'

@Pipe({ name: 'myFromNow', standalone: true })
export class FromNowPipe implements PipeTransform {
  transform (value: string | Date): string {
    if (!value) return ''
    const diffSec = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000))
    if (diffSec < 60) return 'just now'
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} minutes ago`
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hours ago`
    const days = Math.floor(diffSec / 86400)
    if (days < 30) return `${days} days ago`
    const months = Math.floor(days / 30)
    if (months < 12) return `${months} months ago`
    return `${Math.floor(months / 12)} years ago`
  }
}
