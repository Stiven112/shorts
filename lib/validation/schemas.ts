import { z } from 'zod';
import { isValidReceiptNumber, normalizeReceiptNumber } from './receipt';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const caseSchema = z.object({
  receiptNumber: z.string().transform(normalizeReceiptNumber).refine(isValidReceiptNumber, 'Invalid receipt number'),
  clientName: z.string().min(1).max(120),
  caseType: z.string().max(120).optional().or(z.literal('')),
  notes: z.string().max(1000).optional().or(z.literal('')),
  formType: z.string().max(40).optional().default('Unknown'),
  formCategory: z.string().max(60).optional().or(z.literal('')),
  isActive: z.boolean().optional().default(true)
});
