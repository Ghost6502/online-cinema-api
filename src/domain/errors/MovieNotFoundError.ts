import { AppError } from './AppError';

export class MovieNotFoundError extends AppError {
  constructor(movieId: string) {
    super('MOVIE_NOT_FOUND', 404, `Фильм с id ${movieId} не найден`);
    this.name = 'MovieNotFoundError';
  }
}