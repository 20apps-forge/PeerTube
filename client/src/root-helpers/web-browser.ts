export function isAndroid (): boolean {
  return typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)
}

export function isIOS (): boolean {
  return typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent)
}

export function isIphone (): boolean {
  return typeof navigator !== 'undefined' && /iPhone/i.test(navigator.userAgent)
}

export function isMobile (): boolean {
  return isAndroid() || isIOS()
}
