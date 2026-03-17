import { describe, expect, it } from 'vitest';
import { extractFormTypeFromPayload, resolveCaseFormType } from '@/lib/providers/form-type';

describe('form type extraction', () => {
  it('extracts formType when present and falls back to Unknown', () => {
    expect(extractFormTypeFromPayload({ formType: 'I-130' })).toBe('I-130');
    expect(extractFormTypeFromPayload({ formType: '  I-485  ' })).toBe('I-485');
    expect(extractFormTypeFromPayload({})).toBe('Unknown');
  });
});

describe('case form type resolution', () => {
  it('treats provider formType as authoritative when present', () => {
    expect(resolveCaseFormType({ providerFormType: 'I-765', existingFormType: 'I-130' })).toBe('I-765');
  });

  it('preserves existing/manual formType when provider is unavailable', () => {
    expect(resolveCaseFormType({ providerFormType: 'Unknown', existingFormType: 'I-485' })).toBe('I-485');
    expect(resolveCaseFormType({ providerFormType: '', existingFormType: 'I-485' })).toBe('I-485');
  });

  it('falls back to Unknown if neither source has a usable value', () => {
    expect(resolveCaseFormType({ providerFormType: 'Unknown', existingFormType: 'Unknown' })).toBe('Unknown');
  });
});
