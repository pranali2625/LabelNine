let pending;

function load() {
  if (!pending) pending = import('../../shared/blackFridaySale.js');
  return pending;
}

async function sellingPrice(product) {
  const { blackFridayUnitPrice } = await load();
  return blackFridayUnitPrice(product?.price, product?.discountedPrice);
}

async function withSalePrice(product) {
  const { applyBlackFridayToProduct } = await load();
  return applyBlackFridayToProduct(product);
}

module.exports = { sellingPrice, withSalePrice };
