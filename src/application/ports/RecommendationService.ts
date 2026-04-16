import { RecommendationItem } from '../../domain';

export interface RecommendationService {
  getRecommendations(movieId: string): Promise<RecommendationItem[]>;
}