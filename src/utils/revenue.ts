/**
 * Parse a human-readable annual revenue string into a numeric value (euros)
 * for sorting purposes. Returns 0 when the string is empty or unparseable.
 *
 * Supported shapes:
 *  - "7.9 million € (2025)"
 *  - "144,000 € (2022) / 245,000 € (2021)"  (takes the first figure)
 *  - "57,000 € (2025)"
 */
export function parseRevenue(raw: string): number {
  if (!raw) return 0;
  const first = raw.split('/')[0].trim();

  const millionMatch = first.match(/([\d.,]+)\s*million/i);
  if (millionMatch) {
    return parseFloat(millionMatch[1].replace(/,/g, '')) * 1_000_000;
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
