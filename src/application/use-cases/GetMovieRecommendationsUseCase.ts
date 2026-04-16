import {
  MovieNotFoundError,
  RecommendationServiceUnavailableError,
} from '../../domain';
import {
  MovieRepository,
  RecommendationService,
} from '../ports';

export interface GetMovieRecommendationsInput {
  movieId: string;
}

export interface GetMovieRecommendationsOutput {
  items: Array<{
    id: string;
    title: string;
    genre?: string;
  }>;
}

export class GetMovieRecommendationsUseCase {
  constructor(
    private readonly movieRepository: MovieRepository,
    private readonly recommendationService: RecommendationService
  ) {}

  async execute(
    input: GetMovieRecommendationsInput
  ): Promise<GetMovieRecommendationsOutput> {
    const movie = await this.movieRepository.findById(input.movieId);

    if (!movie) {
      throw new MovieNotFoundError(input.movieId);
    }

    try {
      const items = await this.recommendationService.getRecommendations(
        input.movieId
      );

      return {
        items: items.map((item) => ({
          id: item.id,
          title: item.title,
          genre: item.genre,
        })),
      };
    } catch {
      throw new RecommendationServiceUnavailableError();
    }
  }
}