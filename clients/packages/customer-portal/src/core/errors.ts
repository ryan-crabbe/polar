export class PolarPortalError extends Error {
  code: string
  status: number
  details?: Record<string, unknown>
  detail?: unknown

  constructor(options: {
    message: string
    code: string
    status: number
    details?: Record<string, unknown>
    detail?: unknown
  }) {
    super(options.message)
    this.name = 'PolarPortalError'
    this.code = options.code
    this.status = options.status
    this.details = options.details
    this.detail = options.detail
  }

  static fromResponse(error: unknown, response: Response): PolarPortalError {
    const errorObj = error as Record<string, unknown>
    return new PolarPortalError({
      message:
        typeof errorObj?.detail === 'string'
          ? errorObj.detail
          : 'An error occurred',
      code: (errorObj?.type as string) || 'unknown_error',
      status: response.status,
      details: errorObj,
      detail: errorObj?.detail,
    })
  }
}

export class UnauthorizedError extends PolarPortalError {
  constructor(message = 'Unauthorized') {
    super({
      message,
      code: 'unauthorized',
      status: 401,
    })
    this.name = 'UnauthorizedError'
  }
}

export class RateLimitError extends PolarPortalError {
  constructor(message = 'Too many requests') {
    super({
      message,
      code: 'rate_limit_exceeded',
      status: 429,
    })
    this.name = 'RateLimitError'
  }
}
