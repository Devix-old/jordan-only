export const formatPrice = (price, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price);
};

export const calculateSavings = (originalPrice, salePrice) => {
  const amount = originalPrice - salePrice;
  const percentage = Math.round((amount / originalPrice) * 100);
  return { amount, percentage };
};

