export const TYPES = {
  MovieRepository: Symbol.for('MovieRepository'),
  SubscriptionRepository: Symbol.for('SubscriptionRepository'),
  PlaybackSessionRepository: Symbol.for('PlaybackSessionRepository'),
  RecommendationService: Symbol.for('RecommendationService'),
  IdGenerator: Symbol.for('IdGenerator'),

  GetMovieDetailsUseCase: Symbol.for('GetMovieDetailsUseCase'),
  StartPlaybackUseCase: Symbol.for('StartPlaybackUseCase'),
  UpdatePlaybackProgressUseCase: Symbol.for('UpdatePlaybackProgressUseCase'),
  GetMovieRecommendationsUseCase: Symbol.for('GetMovieRecommendationsUseCase'),

  MoviesController: Symbol.for('MoviesController'),
  PlaybackController: Symbol.for('PlaybackController'),
} as const;