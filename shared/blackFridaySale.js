/**
 * Black Friday sale. Every shirt is ₹699.
 * Window is inclusive in Asia/Kolkata: 27 Nov 2026 through 30 Nov 2026.
 * A shirt already priced at ₹699 or less stays at its own price.
 */

const BLACK_FRIDAY_PRICE = 699;
const BLACK_FRIDAY_START = '2026-11-27';
const BLACK_FRIDAY_END = '2026-11-30';
const BLACK_FRIDAY_WINDOW_LABEL = '27 Nov 2026 – 30 Nov 2026';

function istDateString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
}

function isBlackFridaySaleActive(date = new Date()) {
  const day = istDateString(date);
  return day >= BLACK_FRIDAY_START && day <= BLACK_FRIDAY_END;
}

function currentCatalogPrice(catalogPrice, discountedPrice) {
  const catalog = Number(catalogPrice) || 0;
  const hasDiscount = discountedPrice != null && discountedPrice !== '' && !Number.isNaN(Number(discountedPrice));
  return hasDiscount ? Number(discountedPrice) : catalog;
}

function blackFridayUnitPrice(catalogPrice, discountedPrice, date = new Date()) {
  const current = currentCatalogPrice(catalogPrice, discountedPrice);
  if (!isBlackFridaySaleActive(date) || !(current > BLACK_FRIDAY_PRICE)) return current;
  return BLACK_FRIDAY_PRICE;
}

function applyBlackFridayToProduct(product, date = new Date()) {
  if (!product || !isBlackFridaySaleActive(date)) return product;
  const current = currentCatalogPrice(product.price, product.discountedPrice);
  if (!(current > BLACK_FRIDAY_PRICE)) return product;
  return { ...product, salePrice: BLACK_FRIDAY_PRICE };
}

export {
  BLACK_FRIDAY_PRICE,
  BLACK_FRIDAY_START,
  BLACK_FRIDAY_END,
  BLACK_FRIDAY_WINDOW_LABEL,
  isBlackFridaySaleActive,
  blackFridayUnitPrice,
  applyBlackFridayToProduct
};
