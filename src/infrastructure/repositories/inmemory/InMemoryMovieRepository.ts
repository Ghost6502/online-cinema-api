import { Movie } from '../../../domain';
import { MovieRepository } from '../../../application/ports';
import { seedMovies } from '../../data/seed';

export class InMemoryMovieRepository implements MovieRepository {
  private readonly movies: Map<string, Movie>;

  constructor(initialMovies: Movie[] = seedMovies) {
    this.movies = new Map(
      initialMovies.map((movie) => [movie.id, { ...movie }])
    );
  }

  async findById(movieId: string): Promise<Movie | null> {
    const movie = this.movies.get(movieId);

    if (!movie) {
      return null;
    }

    return { ...movie };
  }
}