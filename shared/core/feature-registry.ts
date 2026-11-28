export interface FeatureDescriptor { id: string; name: string; defaultEnabled: boolean; supported: boolean }
export const features: readonly FeatureDescriptor[] = Object.freeze([
  { id: 'sidebar', name: 'Sidebar', defaultEnabled: false, supported: true },
  { id: 'compact-mode', name: 'Compact Mode', defaultEnabled: false, supported: true },
  { id: 'history-suggestions', name: 'History Suggestions', defaultEnabled: false, supported: true },
  { id: 'floating-search', name: 'Floating Search', defaultEnabled: true, supported: true }
]);
