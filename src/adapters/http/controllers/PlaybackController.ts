import { Response, NextFunction } from 'express';
import {
  StartPlaybackUseCase,
  UpdatePlaybackProgressUseCase,
} from '../../../application/use-cases';
import { AuthenticatedRequest } from '../types/AuthenticatedRequest';

export class PlaybackController {
  constructor(
    private readonly startPlaybackUseCase: StartPlaybackUseCase,
    private readonly updatePlaybackProgressUseCase: UpdatePlaybackProgressUseCase
  ) {}

  startPlayback = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.startPlaybackUseCase.execute({
        userId: req.user.id,
        movieId: req.body.movieId,
      });

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  updateProgress = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.updatePlaybackProgressUseCase.execute({
        sessionId: req.params.sessionId,
        positionSeconds: req.body.positionSeconds,
        finished: req.body.finished,
      });

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}