import { describe, expect, it } from 'vitest';
import { caseSchema } from '@/lib/validation/schemas';

describe('csv row schema', () => {
  it('accepts valid rows and rejects invalid rows', () => {
    const valid = caseSchema.safeParse({
      receiptNumber: 'MSC2490123456',
      clientName: 'Jane',
      caseType: 'I-130',
      notes: 'ok',
      isActive: true
    });
    expect(valid.success).toBe(true);

    const invalid = caseSchema.safeParse({
      receiptNumber: 'BAD123',
      clientName: '',
      isActive: true
    });
    expect(invalid.success).toBe(false);
  });
});
