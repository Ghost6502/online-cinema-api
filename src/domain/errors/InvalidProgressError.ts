import { AppError } from './AppError';

export class InvalidProgressError extends AppError {
  constructor() {
    super('INVALID_PROGRESS', 400, 'Переданы некорректные данные прогресса');
    this.name = 'InvalidProgressError';
  }
}