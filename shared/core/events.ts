export type AuraEvent = 'settings-changed' | 'search-open' | 'theme-changed';
export class AuraEvents {
  private listeners = new Map<AuraEvent, Set<(detail?: unknown) => void>>();
  on(event: AuraEvent, listener: (detail?: unknown) => void): () => void {
    const set = this.listeners.get(event) ?? new Set(); set.add(listener); this.listeners.set(event, set);
    return () => set.delete(listener);
  }
  emit(event: AuraEvent, detail?: unknown): void { this.listeners.get(event)?.forEach(listener => listener(detail)); }
}
