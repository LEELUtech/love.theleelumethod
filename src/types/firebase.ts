import type { OfferingPriceFields } from '@/utils/pricing';

export type SendEmailPayload = {
  firstName: string;
  email: string;
};

export type SendEmailResult = {
  success: boolean;
};

export type FirestoreOfferingDoc = OfferingPriceFields & {
  title?: string;
  name?: string;
  description?: string;
  discount_price?: number;
  currency?: string;
  space_id?: string;
  hide_installments?: boolean;
};
