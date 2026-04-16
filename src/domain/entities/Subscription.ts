export interface Subscription {
  userId: string;
  isActive: boolean;
  planName: string;
  expiresAt: Date | null;
}