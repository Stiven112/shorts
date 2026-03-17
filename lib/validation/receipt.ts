const receiptRegex = /^[A-Z]{3}\d{10}$/;

export function normalizeReceiptNumber(value: string): string {
  return value.trim().toUpperCase();
}

export function isValidReceiptNumber(value: string): boolean {
  return receiptRegex.test(normalizeReceiptNumber(value));
}
