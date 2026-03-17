import { CaseStatusProvider, NormalizedCaseStatus } from '@/lib/types/provider';

const statuses = [
  { formType: 'I-485', textEn: 'Case Was Received', descEn: 'USCIS received your case.', textEs: 'Caso recibido', descEs: 'USCIS recibió su caso.' },
  { formType: 'I-765', textEn: 'Request for Evidence Was Sent', descEn: 'USCIS sent an RFE notice.', textEs: 'Solicitud de evidencia enviada', descEs: 'USCIS envió una solicitud de evidencia.' },
  { formType: 'I-130', textEn: 'Case Was Approved', descEn: 'USCIS approved your case.', textEs: 'Caso aprobado', descEs: 'USCIS aprobó su caso.' }
];

export class MockCaseStatusProvider implements CaseStatusProvider {
  async getCaseStatus(receiptNumber: string): Promise<NormalizedCaseStatus> {
    const idx = receiptNumber.charCodeAt(receiptNumber.length - 1) % statuses.length;
    const selected = statuses[idx];
    return {
      receiptNumber,
      formType: selected.formType,
      submittedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
      modifiedDate: new Date(),
      currentStatusTextEn: selected.textEn,
      currentStatusDescriptionEn: selected.descEn,
      currentStatusTextEs: selected.textEs,
      currentStatusDescriptionEs: selected.descEs,
      rawPayload: { provider: 'mock', selected }
    };
  }
}
