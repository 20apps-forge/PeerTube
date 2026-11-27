export type AttributesOnly<T> = {
  [K in keyof T as T[K] extends (...args: any[]) => any ? never : K]: T[K]
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export function arrayOfAllFactory<T> () {
  return <U extends T[]> (array: U & ([T] extends [U[number]] ? unknown : 'Invalid array')) => array
}
