import { Movie } from '../../domain';

export interface MovieRepository {
  findById(movieId: string): Promise<Movie | null>;
}