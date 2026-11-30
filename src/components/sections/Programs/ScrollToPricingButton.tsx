'use client';

import Button, { TrackingData } from '@/components/ui/Button';
import React from 'react';

const DESKTOP_MIN_WIDTH = 1024;
// The middle card is lifted above the grid and card numbers overhang its top edge.
const TOP_GAP = 80;
const BOTTOM_GAP = 24;

function getPricingScrollTop(el: HTMLElement): number {
  const rect = el.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const viewport = window.innerHeight;

  if (window.innerWidth < DESKTOP_MIN_WIDTH) {
    return top - 64;
  }

  const fitsInViewport = rect.height + TOP_GAP + BOTTOM_GAP <= viewport;
  if (fitsInViewport) {
    return top - TOP_GAP - (viewport - rect.height - TOP_GAP - BOTTOM_GAP) / 2;
  }

  // Too tall to fit: keep the CTA buttons at the bottom of the cards in view.
  return top + rect.height - viewport + BOTTOM_GAP;
}

type Props = {
  href: string;
  className?: string;
  trackingData?: TrackingData;
  children: React.ReactNode;
};

export default function ScrollToPricingButton({ href, className, trackingData, children }: Props) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const id = href.startsWith('#') ? href.slice(1) : null;
    const el = id ? document.getElementById(id) : null;
    if (!el) return;

    e.preventDefault();
    window.scrollTo({ top: Math.max(0, getPricingScrollTop(el)), behavior: 'smooth' });
  };

  return (
    <Button variant='primary' className={className} href={href} trackingData={trackingData} onClick={handleClick}>
      {children}
    </Button>
  );
}
