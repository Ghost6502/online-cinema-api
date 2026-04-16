import { AppError } from './AppError';

export class SessionNotFoundError extends AppError {
  constructor(sessionId: string) {
    super('SESSION_NOT_FOUND', 404, `Сессия с id ${sessionId} не найдена`);
    this.name = 'SessionNotFoundError';
  }
}