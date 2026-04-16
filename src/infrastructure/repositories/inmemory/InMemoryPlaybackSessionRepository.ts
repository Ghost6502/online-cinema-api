import { PlaybackSession } from '../../../domain';
import { PlaybackSessionRepository } from '../../../application/ports';
import { seedPlaybackSessions } from '../../data/seed';

export class InMemoryPlaybackSessionRepository
  implements PlaybackSessionRepository
{
  private readonly sessions: Map<string, PlaybackSession>;

  constructor(initialSessions: PlaybackSession[] = seedPlaybackSessions) {
    this.sessions = new Map(
      initialSessions.map((session) => [session.id, this.cloneSession(session)])
    );
  }

  async findById(sessionId: string): Promise<PlaybackSession | null> {
    const session = this.sessions.get(sessionId);

    if (!session) {
      return null;
    }

    return this.cloneSession(session);
  }

  async findActiveByUserIdAndMovieId(
    userId: string,
    movieId: string
  ): Promise<PlaybackSession | null> {
    for (const session of this.sessions.values()) {
      if (
        session.userId === userId &&
        session.movieId === movieId &&
        !session.finished
      ) {
        return this.cloneSession(session);
      }
    }

    return null;
  }

  async create(session: PlaybackSession): Promise<void> {
    this.sessions.set(session.id, this.cloneSession(session));
  }

  async update(session: PlaybackSession): Promise<void> {
    this.sessions.set(session.id, this.cloneSession(session));
  }

  private cloneSession(session: PlaybackSession): PlaybackSession {
    return {
      ...session,
      createdAt: new Date(session.createdAt),
      updatedAt: new Date(session.updatedAt),
    };
  }
}