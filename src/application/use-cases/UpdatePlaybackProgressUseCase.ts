import {
  InvalidProgressError,
  SessionNotFoundError,
} from '../../domain';
import { PlaybackSessionRepository } from '../ports';

export interface UpdatePlaybackProgressInput {
  sessionId: string;
  positionSeconds: number;
  finished?: boolean;
}

export interface UpdatePlaybackProgressOutput {
  sessionId: string;
  savedPositionSeconds: number;
  finished: boolean;
}

export class UpdatePlaybackProgressUseCase {
  constructor(
    private readonly playbackSessionRepository: PlaybackSessionRepository
  ) {}

  async execute(
    input: UpdatePlaybackProgressInput
  ): Promise<UpdatePlaybackProgressOutput> {
    if (
      !Number.isInteger(input.positionSeconds) ||
      input.positionSeconds < 0
    ) {
      throw new InvalidProgressError();
    }

    const session = await this.playbackSessionRepository.findById(
      input.sessionId
    );

    if (!session) {
      throw new SessionNotFoundError(input.sessionId);
    }

    session.positionSeconds = input.positionSeconds;

    if (typeof input.finished === 'boolean') {
      session.finished = input.finished;
    }

    session.updatedAt = new Date();

    await this.playbackSessionRepository.update(session);

    return {
      sessionId: session.id,
      savedPositionSeconds: session.positionSeconds,
      finished: session.finished,
    };
  }
}