type TimestampLike = { toMillis: () => number } | Date | string | number | null | undefined;

export type OfferingPriceFields = {
  price?: number;
  next_price?: number;
  next_price_at?: TimestampLike;
};

function toMillis(value: TimestampLike): number | null {
  if (value == null) return null;
  if (typeof value === 'number') return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const ms = new Date(value).getTime();
    return Number.isNaN(ms) ? null : ms;
  }
  if (typeof value.toMillis === 'function') return value.toMillis();
  return null;
}

// Price in cents that applies at `now`: `next_price` once `next_price_at` has passed, otherwise `price`.
export function resolveOfferingPriceCents(offering: OfferingPriceFields, now: number = Date.now()): number {
  const base = typeof offering.price === 'number' ? Math.round(offering.price) : 0;
  const next = offering.next_price;
  const switchAt = toMillis(offering.next_price_at);

  if (typeof next === 'number' && next > 0 && switchAt !== null && now >= switchAt) {
    return Math.round(next);
  }
  return base;
}
