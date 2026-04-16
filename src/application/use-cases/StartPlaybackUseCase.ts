import {
  MovieNotFoundError,
  PlaybackConflictError,
  SubscriptionRequiredError,
  PlaybackSession,
} from '../../domain';
import {
  IdGenerator,
  MovieRepository,
  PlaybackSessionRepository,
  SubscriptionRepository,
} from '../ports';

export interface StartPlaybackInput {
  userId: string;
  movieId: string;
}

export interface StartPlaybackOutput {
  sessionId: string;
  movieId: string;
  startPositionSeconds: number;
}

export class StartPlaybackUseCase {
  constructor(
    private readonly movieRepository: MovieRepository,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly playbackSessionRepository: PlaybackSessionRepository,
    private readonly idGenerator: IdGenerator
  ) {}

  async execute(input: StartPlaybackInput): Promise<StartPlaybackOutput> {
    const movie = await this.movieRepository.findById(input.movieId);

    if (!movie) {
      throw new MovieNotFoundError(input.movieId);
    }

    if (!movie.availableForPlayback) {
      throw new PlaybackConflictError();
    }

    const subscription = await this.subscriptionRepository.findByUserId(
      input.userId
    );

    const hasActiveSubscription =
      !!subscription &&
      subscription.isActive &&
      (!subscription.expiresAt ||
        subscription.expiresAt.getTime() > Date.now());

    if (!hasActiveSubscription) {
      throw new SubscriptionRequiredError();
    }

    const existingSession =
      await this.playbackSessionRepository.findActiveByUserIdAndMovieId(
        input.userId,
        input.movieId
      );

    if (existingSession) {
      throw new PlaybackConflictError();
    }

    const now = new Date();
    const session: PlaybackSession = {
      id: this.idGenerator.nextPlaybackSessionId(),
      userId: input.userId,
      movieId: input.movieId,
      positionSeconds: 0,
      finished: false,
      createdAt: now,
      updatedAt: now,
    };

    await this.playbackSessionRepository.create(session);

    return {
      sessionId: session.id,
      movieId: session.movieId,
      startPositionSeconds: 0,
    };
  }
}