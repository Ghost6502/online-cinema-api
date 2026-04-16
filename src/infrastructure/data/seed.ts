import {
  Movie,
  PlaybackSession,
  RecommendationItem,
  Subscription,
} from '../../domain';

export const seedMovies: Movie[] = [
  {
    id: 'mv_101',
    title: 'Interstellar',
    description: 'Научно-фантастический фильм о межзвёздном путешествии.',
    genre: 'sci-fi',
    durationMinutes: 169,
    ageRating: '12+',
    availableForPlayback: true,
  },
  {
    id: 'mv_202',
    title: 'The Martian',
    description: 'История выживания астронавта на Марсе.',
    genre: 'sci-fi',
    durationMinutes: 144,
    ageRating: '12+',
    availableForPlayback: true,
  },
  {
    id: 'mv_203',
    title: 'Inception',
    description: 'Фильм о проникновении в сны и многоуровневой реальности.',
    genre: 'sci-fi',
    durationMinutes: 148,
    ageRating: '12+',
    availableForPlayback: true,
  },
  {
    id: 'mv_204',
    title: 'Blade Runner 2049',
    description: 'Неонуарный научно-фантастический фильм о будущем.',
    genre: 'sci-fi',
    durationMinutes: 164,
    ageRating: '16+',
    availableForPlayback: true,
  },
  {
    id: 'mv_500',
    title: 'Test Recommendation Failure',
    description: 'Тестовый фильм для проверки недоступности сервиса рекомендаций.',
    genre: 'test',
    durationMinutes: 90,
    ageRating: '12+',
    availableForPlayback: true,
  },
];

export const seedSubscriptions: Subscription[] = [
  {
    userId: 'user_1',
    isActive: true,
    planName: 'premium',
    expiresAt: new Date('2099-12-31T23:59:59.000Z'),
  },
  {
    userId: 'user_2',
    isActive: false,
    planName: 'basic',
    expiresAt: null,
  },
];

export const seedPlaybackSessions: PlaybackSession[] = [
  {
    id: 'ps_5001',
    userId: 'user_1',
    movieId: 'mv_202',
    positionSeconds: 1840,
    finished: false,
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
    updatedAt: new Date('2026-01-01T10:30:00.000Z'),
  },
];

export const seedRecommendations: Record<string, RecommendationItem[]> = {
  mv_101: [
    { id: 'mv_202', title: 'The Martian', genre: 'sci-fi' },
    { id: 'mv_203', title: 'Inception', genre: 'sci-fi' },
    { id: 'mv_204', title: 'Blade Runner 2049', genre: 'sci-fi' },
  ],
  mv_202: [
    { id: 'mv_101', title: 'Interstellar', genre: 'sci-fi' },
    { id: 'mv_203', title: 'Inception', genre: 'sci-fi' },
  ],
  mv_203: [
    { id: 'mv_101', title: 'Interstellar', genre: 'sci-fi' },
    { id: 'mv_204', title: 'Blade Runner 2049', genre: 'sci-fi' },
  ],
};