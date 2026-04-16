import { AppError } from './AppError';

export class SubscriptionRequiredError extends AppError {
  constructor() {
    super('SUBSCRIPTION_REQUIRED', 403, 'Доступ к просмотру запрещён');
    this.name = 'SubscriptionRequiredError';
  }
}