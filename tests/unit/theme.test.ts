import { describe, expect, it } from 'vitest';
import { themePresets } from '../../shared/themes/theme-manager.js';
describe('theme engine',()=>{it('provides two real presets',()=>{expect(themePresets.map(x=>x.name)).toEqual(['AURA Dark','AURA Light']);});});
