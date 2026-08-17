"use client";

import LiveProfitCalculator from "../_shared/LiveProfitCalculator";

export default function Calculator() {
  return (
    <LiveProfitCalculator
      platform="Shopee Live"
      hubHref="/tools/shopee-fee-calculator"
      relatedHref="/tools/shopee-affiliate-calculator"
    />
  );
}
