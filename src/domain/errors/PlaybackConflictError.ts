import { AppError } from './AppError';

export class PlaybackConflictError extends AppError {
  constructor() {
    super(
      'PLAYBACK_CONFLICT',
      409,
      'Невозможно запустить просмотр в текущем состоянии'
    );
    this.name = 'PlaybackConflictError';
  }
}