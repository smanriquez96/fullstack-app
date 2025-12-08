export class ApiException extends Error {
  status: number
  details?: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = 'ApiException'
    this.status = status
    this.details = details
  }
}
