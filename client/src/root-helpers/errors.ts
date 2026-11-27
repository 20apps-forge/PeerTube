export interface PeerTubeHTTPErrorOptions {
  status?: number
  body?: any
  headers?: any
  url?: string
}

export class PeerTubeHTTPError extends Error {
  status?: number
  body?: any
  headers?: any
  url?: string

  constructor (message: string, statusOrOptions?: number | PeerTubeHTTPErrorOptions, body?: any) {
    super(message)
    if (typeof statusOrOptions === 'object' && statusOrOptions !== null) {
      this.status = statusOrOptions.status
      this.body = statusOrOptions.body
      this.headers = statusOrOptions.headers
      this.url = statusOrOptions.url
    } else if (typeof statusOrOptions === 'number') {
      this.status = statusOrOptions
      this.body = body
    } else {
      this.body = body
    }
  }
}

export class PeerTubeReconnectError extends Error {
  alreadyNotified: boolean

  constructor (message = 'Session expired, please log in again', alreadyNotified = false) {
    super(message)
    this.alreadyNotified = alreadyNotified
  }
}
