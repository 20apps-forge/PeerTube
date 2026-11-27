import { Pipe, PipeTransform } from '@angular/core'
import { getBytes } from '@root-helpers/bytes'

@Pipe({ name: 'bytes', standalone: true })
export class BytesPipe implements PipeTransform {
  transform (value: number, decimals = 2): string {
    return getBytes(value, decimals)
  }
}
