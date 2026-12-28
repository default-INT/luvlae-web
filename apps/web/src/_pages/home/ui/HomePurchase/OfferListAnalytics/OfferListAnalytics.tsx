'use client';

import { useEffect, useMemo, useRef } from 'react';

import { getHomeOfferListAnalytics } from '@/entities/product';
import { isAnalyticsEnabled, trackItemListEvent } from '@/shared/lib/analytics';

import { observeOfferImpressions } from './utils/observeOfferImpressions';
import { getOfferSelection } from './utils/getOfferSelection';

import type { ChangeEvent, ReactNode } from 'react';
import type { PurchaseOffer } from '@/entities/product';

interface Props {
  offers: PurchaseOffer[];
  selected?: string;
  children: ReactNode;
}

export const OfferListAnalytics = (props: Props) => {
  const { offers, selected, children } = props;
  const element = useRef<HTMLDivElement>(null);
  const seen = useRef(new Set<string>());
  const parameters = useMemo(() => getHomeOfferListAnalytics(offers), [offers]);

  useEffect(() => {
    if (!isAnalyticsEnabled() || !element.current || typeof IntersectionObserver === 'undefined') return;

    return observeOfferImpressions(element.current, parameters, seen.current);
  }, [parameters]);

  const selectOffer = (event: ChangeEvent<HTMLDivElement>) => {
    const input = event.target;

    if (!(input instanceof HTMLInputElement) || input.type !== 'radio' || !input.checked) return;

    const option = input.closest('[data-offer-id]');

    if (option?.getAttribute('data-offer-id') !== input.value) return;

    const selection = getOfferSelection(parameters, selected, input.value);

    if (selection) trackItemListEvent('select_item', selection);
  };

  return <div ref={element} onChange={selectOffer}>{children}</div>;
};
