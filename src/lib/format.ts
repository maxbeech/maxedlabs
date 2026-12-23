const whole = new Intl.NumberFormat('en-GB');

export const num = (n: number) => whole.format(n);
/** Money: whole amounts without pennies, small ones with. */
export const money = (n: number, sign = '$') =>
  sign + (Number.isInteger(n) ? num(n) : n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: n < 0.1 ? 3 : 2 }));
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** For columns of prices: pennies under a hundred, none above. */
export const price = (n: number) => (n >= 99.995 ? `$${num(Math.round(n))}` : `$${n.toFixed(2)}`);
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const word = (n: number) => WORDS[n] ?? num(n);
export const Word = (n: number) => word(n).replace(/^./, (c) => c.toUpperCase());
