import 'reflect-metadata';

import { createApp } from './app';
import { container, TYPES } from './infrastructure/di';
import {
  MoviesController,
  PlaybackController,
} from './adapters/http';

const PORT = Number(process.env.PORT) || 3000;

const moviesController = container.get<MoviesController>(TYPES.MoviesController);
const playbackController = container.get<PlaybackController>(TYPES.PlaybackController);

const app = createApp(moviesController, playbackController);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});