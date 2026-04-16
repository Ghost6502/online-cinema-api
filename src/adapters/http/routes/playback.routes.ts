import { Router } from 'express';
import { PlaybackController } from '../controllers/PlaybackController';
import { mockAuth } from '../middleware/mockAuth';

export function createPlaybackRouter(controller: PlaybackController): Router {
  const router = Router();

  router.post('/sessions', mockAuth, controller.startPlayback);
  router.patch('/sessions/:sessionId/progress', mockAuth, controller.updateProgress);

  return router;
}