'use client';

import { formatPriceFromCents } from '@/helpers';
import useProductStore from '@/store/useProductStore';
import React from 'react';

type Props = {
  productId: string;
  // Server-rendered price; the cached page can lag behind Firestore, so the browser re-checks it.
  fallbackCents: number | null | undefined;
};

export default function LivePrice({ productId, fallbackCents }: Props) {
  const product = useProductStore((s) => s.productsById[productId]);
  const fetchProduct = useProductStore((s) => s.fetchProduct);

  React.useEffect(() => {
    void fetchProduct(productId);
  }, [fetchProduct, productId]);

  const cents = product?.price || fallbackCents;
  if (!cents) return null;

  return <>{formatPriceFromCents(cents, { showCents: cents % 100 !== 0 })}</>;
}
