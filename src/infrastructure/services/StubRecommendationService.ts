import { RecommendationItem } from '../../domain';
import { RecommendationService } from '../../application/ports';
import { seedRecommendations } from '../data/seed';

export class StubRecommendationService implements RecommendationService {
  async getRecommendations(movieId: string): Promise<RecommendationItem[]> {
    if (movieId === 'mv_500') {
      throw new Error('Recommendation service is unavailable');
    }

    const items = seedRecommendations[movieId] ?? [];

    return items.map((item) => ({ ...item }));
  }
}