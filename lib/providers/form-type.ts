export function extractFormTypeFromPayload(payload: Record<string, unknown>): string {
  const value = payload.formType;
  if (typeof value === 'string' && value.trim().length > 0) return value.trim();
  return 'Unknown';
}

export function resolveCaseFormType(input: { providerFormType: string | null | undefined; existingFormType: string | null | undefined }): string {
  const providerFormType = input.providerFormType?.trim();
  if (providerFormType && providerFormType !== 'Unknown') {
    return providerFormType;
  }

  const existingFormType = input.existingFormType?.trim();
  if (existingFormType && existingFormType !== 'Unknown') {
    return existingFormType;
  }

  return 'Unknown';
}
