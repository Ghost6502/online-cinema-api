import { IdGenerator } from '../../application/ports';

export class SimpleIdGenerator implements IdGenerator {
  private counter = 6000;

  nextPlaybackSessionId(): string {
    this.counter += 1;
    return `ps_${this.counter}`;
  }
}