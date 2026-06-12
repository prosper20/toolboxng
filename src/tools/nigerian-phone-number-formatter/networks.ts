/**
 * Nigerian mobile number prefixes mapped to their network operator. Keyed by
 * the 4-digit local prefix (including the leading 0). Used to detect the
 * carrier of a Nigerian number; ported numbers may differ from the original
 * allocation.
 */
export const NETWORK_PREFIXES: Record<string, string> = {
  // MTN
  '0703': 'MTN', '0704': 'MTN', '0706': 'MTN', '0803': 'MTN', '0806': 'MTN',
  '0810': 'MTN', '0813': 'MTN', '0814': 'MTN', '0816': 'MTN', '0903': 'MTN',
  '0906': 'MTN', '0913': 'MTN', '0916': 'MTN',
  // Glo
  '0705': 'Glo', '0805': 'Glo', '0807': 'Glo', '0811': 'Glo', '0815': 'Glo',
  '0905': 'Glo', '0915': 'Glo',
  // Airtel
  '0701': 'Airtel', '0708': 'Airtel', '0802': 'Airtel', '0808': 'Airtel',
  '0812': 'Airtel', '0901': 'Airtel', '0902': 'Airtel', '0904': 'Airtel',
  '0907': 'Airtel', '0911': 'Airtel', '0912': 'Airtel',
  // 9mobile
  '0809': '9mobile', '0817': '9mobile', '0818': '9mobile', '0908': '9mobile', '0909': '9mobile',
};
