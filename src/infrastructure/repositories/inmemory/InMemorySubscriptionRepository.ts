import { Subscription } from '../../../domain';
import { SubscriptionRepository } from '../../../application/ports';
import { seedSubscriptions } from '../../data/seed';

export class InMemorySubscriptionRepository implements SubscriptionRepository {
  private readonly subscriptions: Map<string, Subscription>;

  constructor(initialSubscriptions: Subscription[] = seedSubscriptions) {
    this.subscriptions = new Map(
      initialSubscriptions.map((subscription) => [
        subscription.userId,
        this.cloneSubscription(subscription),
      ])
    );
  }

  async findByUserId(userId: string): Promise<Subscription | null> {
    const subscription = this.subscriptions.get(userId);

    if (!subscription) {
      return null;
    }

    return this.cloneSubscription(subscription);
  }

  private cloneSubscription(subscription: Subscription): Subscription {
    return {
      ...subscription,
      expiresAt: subscription.expiresAt
        ? new Date(subscription.expiresAt)
        : null,
    };
  }
}