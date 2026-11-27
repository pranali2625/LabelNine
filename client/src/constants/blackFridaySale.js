export {
  BLACK_FRIDAY_PRICE,
  BLACK_FRIDAY_START,
  BLACK_FRIDAY_END,
  BLACK_FRIDAY_WINDOW_LABEL,
  isBlackFridaySaleActive,
  blackFridayUnitPrice,
  applyBlackFridayToProduct
} from '../../../shared/blackFridaySale.js'

export function productOfferPrice(product) {
  if (product?.salePrice != null && product.salePrice !== '') return Number(product.salePrice)
  if (product?.discountedPrice != null && product.discountedPrice !== '') return Number(product.discountedPrice)
  return Number(product?.price) || 0
}

export function productStrikePrice(product) {
  const current = productOfferPrice(product)
  const catalog = Number(product?.price) || 0
  return current < catalog ? catalog : null
}
