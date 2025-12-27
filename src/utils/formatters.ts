// src/utils/formatters.ts

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const truncateText = (text: string, limit: number): string => {
  return text.length > limit ? `${text.substring(0, limit)}...` : text;
};

export const formatRating = (rating: number): string => {
  return `${rating.toFixed(1)}`;
};

export const calculateOriginalPrice = (price: number, discountPercentage: number): string => {
  const originalPrice = price / (1 - discountPercentage / 100);
  return formatCurrency(originalPrice);
};