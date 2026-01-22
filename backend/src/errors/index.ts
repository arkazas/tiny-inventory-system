import { StatusCodes, ReasonPhrases } from 'http-status-codes';

export class MainError extends Error {
  status = StatusCodes.BAD_REQUEST;
  constructor(message: string) {
    super(message);
  }
}

export class UnauthorizedError extends MainError {
  constructor(message: string) {
    super(message);
    this.message = ReasonPhrases.UNAUTHORIZED;
    this.status = StatusCodes.UNAUTHORIZED;
  }
}

export class NotFoundError extends MainError {
  constructor(message: string) {
    super(message);
    this.status = StatusCodes.NOT_FOUND;
  }
}
