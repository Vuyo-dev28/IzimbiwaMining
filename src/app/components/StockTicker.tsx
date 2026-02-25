import React, { useEffect, useState } from 'react';

type MetalQuote = {
  name: string;
  price: number | null;
  change: number | null;
};

export function StockTicker() {
  const [metals, setMetals] = useState<MetalQuote[]>([
    { name: 'Gold', price: null, change: null },
    { name: 'Silver', price: null, change: null },
    { name: 'Platinum', price: null, change: null },
    { name: 'Palladium', price: null, change: null },
  ]);

  useEffect(() => {
    let cancelled = false;

    async function fetchMetals() {
      try {
        const apiKey = import.meta.env.VITE_GOLD_API_KEY as string;
        if (!apiKey) return;

        const res = await fetch(
          'https://gold.g.apised.com/v1/latest?metals=XAU,XAG,XPT,XPD&base_currency=USD&currencies=USD&weight_unit=gram',
          {
            method: 'GET',
            headers: { 'x-api-key': apiKey },
          }
        );

        if (!res.ok || cancelled) return;

        const data = await res.json();
        const prices = data?.data?.metal_prices ?? {};

        const codeByName: Record<string, string> = {
          Gold: 'XAU',
          Silver: 'XAG',
          Platinum: 'XPT',
          Palladium: 'XPD',
        };

        const next = metals.map((metal) => {
          const code = codeByName[metal.name];
          const metalData = prices[code];

          return {
            ...metal,
            price: typeof metalData?.price === 'number' ? metalData.price : null,
            change:
              typeof metalData?.change_percentage === 'number'
                ? metalData.change_percentage
                : null,
          };
        });

        setMetals(next);
      } catch (err) {
        console.error('Metal fetch error:', err);
      }
    }

    fetchMetals();
    const interval = setInterval(fetchMetals, 60000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="ticker-container">
      <div className="ticker-track">
        {[...metals, ...metals].map((metal, index) => (
          <div key={index} className="ticker-item">
            <span className="ticker-name">
              {metal.name.toUpperCase()}
            </span>

            <span className="ticker-price">
              {typeof metal.price === 'number'
                ? `$${metal.price.toFixed(2)}`
                : '---'}
            </span>

            {typeof metal.change === 'number' && (
              <span
                className={
                  metal.change >= 0
                    ? 'ticker-change-positive'
                    : 'ticker-change-negative'
                }
              >
                {metal.change >= 0 ? '+' : ''}
                {metal.change.toFixed(2)}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}