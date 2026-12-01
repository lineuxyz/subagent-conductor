'use strict';

const DEFAULT_REGION = process.env.TAX_REGION || 'EU';
const RATES = { EU: 0.21, US: 0.07, BR: 0.17 };

// Rates come from a remote service in production; this stub keeps the async signature.
async function getTaxRate(region = DEFAULT_REGION) {
  const rate = RATES[region];
  if (rate === undefined) throw new Error(`unknown tax region: ${region}`);
  return rate;
}

module.exports = { getTaxRate };
