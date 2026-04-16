import { Request, Response, NextFunction } from 'express';
import {
  GetMovieDetailsUseCase,
  GetMovieRecommendationsUseCase,
} from '../../../application/use-cases';

export class MoviesController {
  constructor(
    private readonly getMovieDetailsUseCase: GetMovieDetailsUseCase,
    private readonly getMovieRecommendationsUseCase: GetMovieRecommendationsUseCase
  ) {}

  getMovieById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.getMovieDetailsUseCase.execute({
        movieId: req.params.movieId,
      });

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  getRecommendations = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.getMovieRecommendationsUseCase.execute({
        movieId: req.params.movieId,
      });

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}