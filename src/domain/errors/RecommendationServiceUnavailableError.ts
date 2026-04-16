import { AppError } from './AppError';

export class RecommendationServiceUnavailableError extends AppError {
  constructor() {
    super(
      'RECOMMENDATION_SERVICE_UNAVAILABLE',
      503,
      'Сервис рекомендаций временно недоступен'
    );
    this.name = 'RecommendationServiceUnavailableError';
  }
}