export const logger = {
  info: (...args: any[]) => console.info('[PeerTube]', ...args),
  warn: (...args: any[]) => console.warn('[PeerTube]', ...args),
  error: (...args: any[]) => console.error('[PeerTube]', ...args),
  clientError: (...args: any[]) => console.error('[PeerTube Client]', ...args),
  debug: (...args: any[]) => console.debug('[PeerTube]', ...args)
}
