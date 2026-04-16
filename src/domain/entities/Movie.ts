export type AgeRating = '0+' | '6+' | '12+' | '16+' | '18+';

export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  durationMinutes: number;
  ageRating: AgeRating;
  availableForPlayback: boolean;
}