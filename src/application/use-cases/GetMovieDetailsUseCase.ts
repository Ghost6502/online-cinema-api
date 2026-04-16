import { MovieNotFoundError } from '../../domain';
import { MovieRepository } from '../ports';

export interface GetMovieDetailsInput {
  movieId: string;
}

export interface GetMovieDetailsOutput {
  id: string;
  title: string;
  description: string;
  genre: string;
  durationMinutes: number;
  ageRating: string;
  availableForPlayback: boolean;
}

export class GetMovieDetailsUseCase {
  constructor(private readonly movieRepository: MovieRepository) {}

  async execute(input: GetMovieDetailsInput): Promise<GetMovieDetailsOutput> {
    const movie = await this.movieRepository.findById(input.movieId);

    if (!movie) {
      throw new MovieNotFoundError(input.movieId);
    }

    return {
      id: movie.id,
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      durationMinutes: movie.durationMinutes,
      ageRating: movie.ageRating,
      availableForPlayback: movie.availableForPlayback,
    };
  }
}