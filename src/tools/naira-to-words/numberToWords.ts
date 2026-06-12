/**
 * Converts whole numbers to English words (British/Nigerian style, using "and"
 * after hundreds). Supports values up to the trillions, which covers any
 * realistic cheque or invoice amount.
 */

const ONES = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen',
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];

const below1000 = (n: number): string => {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  let words = '';
  if (hundreds > 0) {
    words += `${ONES[hundreds]} hundred`;
  }
  if (rest > 0) {
    if (hundreds > 0) {
      words += ' and ';
    }
    if (rest < 20) {
      words += ONES[rest];
    } else {
      words += TENS[Math.floor(rest / 10)];
      if (rest % 10 > 0) {
        words += `-${ONES[rest % 10]}`;
      }
    }
  }
  return words;
};

export const numberToWords = (value: number): string => {
  if (value === 0) {
    return 'zero';
  }
  const groups: number[] = [];
  let x = value;
  while (x > 0) {
    groups.push(x % 1000);
    x = Math.floor(x / 1000);
  }
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i -= 1) {
    const g = groups[i];
    if (g === undefined || g === 0) {
      continue;
    }
    const scale = SCALES[i];
    parts.push(scale ? `${below1000(g)} ${scale}` : below1000(g));
  }
  return parts.join(', ');
};
