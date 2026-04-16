import { PlaybackSession } from '../../domain';

export interface PlaybackSessionRepository {
  findById(sessionId: string): Promise<PlaybackSession | null>;

  findActiveByUserIdAndMovieId(
    userId: string,
    movieId: string
  ): Promise<PlaybackSession | null>;

  create(session: PlaybackSession): Promise<void>;

  update(session: PlaybackSession): Promise<void>;
}