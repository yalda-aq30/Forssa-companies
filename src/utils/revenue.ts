/**
 * Parse a human-readable annual revenue string into a numeric value (euros)
 * for sorting purposes. Returns 0 when the string is empty or unparseable.
 *
 * Supported shapes:
 *  - "7.9 million € (2025)"
 *  - "355.4 M€ (2025)"
 *  - "150 K€ (2024)"
 *  - "144,000 € (2022) / 245,000 € (2021)"  (takes the first figure)
 */
export function parseRevenue(raw: string): number {
  if (!raw) return 0;
  const first = raw.split('/')[0].trim();

  const millionMatch = first.match(/([\d.,]+)\s*million/i);
  if (millionMatch) {
    return parseFloat(millionMatch[1].replace(/,/g, '')) * 1_000_000;
  }

  const mEuroMatch = first.match(/([\d.,]+)\s*M€/i);
  if (mEuroMatch) {
    return parseFloat(mEuroMatch[1].replace(/,/g, '')) * 1_000_000;
  }

  const kEuroMatch = first.match(/([\d.,]+)\s*K€/i);
  if (kEuroMatch) {
    return parseFloat(kEuroMatch[1].replace(/,/g, '')) * 1_000;
  }

  const numMatch = first.match(/([\d.,]+)\s*€?/);
  if (numMatch) {
    return parseFloat(numMatch[1].replace(/,/g, ''));
  }
  return 0;
}

export function formatEuro(value: number): string {
  return new Intl.NumberFormat('fi-FI', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}
