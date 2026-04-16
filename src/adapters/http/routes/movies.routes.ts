import { Router } from 'express';
import { MoviesController } from '../controllers/MoviesController';

export function createMoviesRouter(controller: MoviesController): Router {
  const router = Router();

  router.get('/:movieId', controller.getMovieById);
  router.get('/:movieId/recommendations', controller.getRecommendations);

  return router;
}