export const money = (amount: number, currency = 'USD') => new Intl.NumberFormat('en-US', {
  style: 'currency', currency,
}).format(amount / 100);
