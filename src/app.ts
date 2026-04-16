import express, { Express } from 'express';

import {
  createMoviesRouter,
  createPlaybackRouter,
  errorHandler,
  MoviesController,
  PlaybackController,
} from './adapters/http';

export function createApp(
  moviesController: MoviesController,
  playbackController: PlaybackController
): Express {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/movies', createMoviesRouter(moviesController));
  app.use('/playback', createPlaybackRouter(playbackController));

  app.use(errorHandler);

  return app;
}