import 'reflect-metadata';
import { Container } from 'inversify';

import {
  GetMovieDetailsUseCase,
  GetMovieRecommendationsUseCase,
  StartPlaybackUseCase,
  UpdatePlaybackProgressUseCase,
} from '../../application/use-cases';

import {
  IdGenerator,
  MovieRepository,
  PlaybackSessionRepository,
  RecommendationService,
  SubscriptionRepository,
} from '../../application/ports';

import {
  InMemoryMovieRepository,
  InMemoryPlaybackSessionRepository,
  InMemorySubscriptionRepository,
  SimpleIdGenerator,
  StubRecommendationService,
} from '../index';

import {
  MoviesController,
  PlaybackController,
} from '../../adapters/http';

import { TYPES } from './types';

const container = new Container();

container
  .bind<MovieRepository>(TYPES.MovieRepository)
  .toConstantValue(new InMemoryMovieRepository());

container
  .bind<SubscriptionRepository>(TYPES.SubscriptionRepository)
  .toConstantValue(new InMemorySubscriptionRepository());

container
  .bind<PlaybackSessionRepository>(TYPES.PlaybackSessionRepository)
  .toConstantValue(new InMemoryPlaybackSessionRepository());

container
  .bind<RecommendationService>(TYPES.RecommendationService)
  .toConstantValue(new StubRecommendationService());

container
  .bind<IdGenerator>(TYPES.IdGenerator)
  .toConstantValue(new SimpleIdGenerator());

container
  .bind<GetMovieDetailsUseCase>(TYPES.GetMovieDetailsUseCase)
  .toConstantValue(
    new GetMovieDetailsUseCase(
      container.get<MovieRepository>(TYPES.MovieRepository)
    )
  );

container
  .bind<StartPlaybackUseCase>(TYPES.StartPlaybackUseCase)
  .toConstantValue(
    new StartPlaybackUseCase(
      container.get<MovieRepository>(TYPES.MovieRepository),
      container.get<SubscriptionRepository>(TYPES.SubscriptionRepository),
      container.get<PlaybackSessionRepository>(TYPES.PlaybackSessionRepository),
      container.get<IdGenerator>(TYPES.IdGenerator)
    )
  );

container
  .bind<UpdatePlaybackProgressUseCase>(TYPES.UpdatePlaybackProgressUseCase)
  .toConstantValue(
    new UpdatePlaybackProgressUseCase(
      container.get<PlaybackSessionRepository>(TYPES.PlaybackSessionRepository)
    )
  );

container
  .bind<GetMovieRecommendationsUseCase>(TYPES.GetMovieRecommendationsUseCase)
  .toConstantValue(
    new GetMovieRecommendationsUseCase(
      container.get<MovieRepository>(TYPES.MovieRepository),
      container.get<RecommendationService>(TYPES.RecommendationService)
    )
  );

container
  .bind<MoviesController>(TYPES.MoviesController)
  .toConstantValue(
    new MoviesController(
      container.get<GetMovieDetailsUseCase>(TYPES.GetMovieDetailsUseCase),
      container.get<GetMovieRecommendationsUseCase>(
        TYPES.GetMovieRecommendationsUseCase
      )
    )
  );

container
  .bind<PlaybackController>(TYPES.PlaybackController)
  .toConstantValue(
    new PlaybackController(
      container.get<StartPlaybackUseCase>(TYPES.StartPlaybackUseCase),
      container.get<UpdatePlaybackProgressUseCase>(
        TYPES.UpdatePlaybackProgressUseCase
      )
    )
  );

export { container };