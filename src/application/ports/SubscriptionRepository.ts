import { Subscription } from '../../domain';

export interface SubscriptionRepository {
  findByUserId(userId: string): Promise<Subscription | null>;
}