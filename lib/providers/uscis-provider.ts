import { extractFormTypeFromPayload } from '@/lib/providers/form-type';
import { CaseStatusProvider, NormalizedCaseStatus } from '@/lib/types/provider';

export class UscisCaseStatusProvider implements CaseStatusProvider {
  async getCaseStatus(receiptNumber: string): Promise<NormalizedCaseStatus> {
    const apiBaseUrl = process.env.USCIS_API_BASE_URL;
    const apiKey = process.env.USCIS_API_KEY;

    if (!apiBaseUrl || !apiKey) {
      throw new Error('USCIS API credentials are not configured.');
    }

    // TODO: Replace with official USCIS API request/response contract when credentials and docs are finalized.
    const stubPayload: Record<string, unknown> = {
      receiptNumber,
      formType: 'Unknown',
      submittedDate: null,
      modifiedDate: new Date().toISOString(),
      currentStatusTextEn: 'USCIS provider stub response',
      currentStatusDescriptionEn: 'Waiting for official API wiring.',
      currentStatusTextEs: 'Respuesta temporal del proveedor USCIS',
      currentStatusDescriptionEs: 'Pendiente de integración oficial del API.'
    };

    return {
      receiptNumber,
      formType: extractFormTypeFromPayload(stubPayload),
      submittedDate: null,
      modifiedDate: new Date(),
      currentStatusTextEn: String(stubPayload.currentStatusTextEn),
      currentStatusDescriptionEn: String(stubPayload.currentStatusDescriptionEn),
      currentStatusTextEs: String(stubPayload.currentStatusTextEs),
      currentStatusDescriptionEs: String(stubPayload.currentStatusDescriptionEs),
      rawPayload: stubPayload
    };
  }
}
