import { AuraEvents } from './events.js';
export class AuraApp {
  readonly events = new AuraEvents();
  async start(): Promise<void> {
    document.documentElement.dataset.auraReady = 'true';
  }
}
