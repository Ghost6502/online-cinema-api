export interface PlaybackSession {
  id: string;
  userId: string;
  movieId: string;
  positionSeconds: number;
  finished: boolean;
  createdAt: Date;
  updatedAt: Date;
}