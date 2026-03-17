import { describe, expect, it } from 'vitest';
import { isValidReceiptNumber, normalizeReceiptNumber } from '@/lib/validation/receipt';

describe('receipt validation', () => {
  it('normalizes and validates expected format', () => {
    expect(normalizeReceiptNumber(' msc2490123456 ')).toBe('MSC2490123456');
    expect(isValidReceiptNumber('MSC2490123456')).toBe(true);
    expect(isValidReceiptNumber('abc123')).toBe(false);
  });
});
