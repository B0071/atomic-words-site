export const BELIEVER_DISCOUNT = 0.15

export const formatPrice = (amount) => `$${amount.toFixed(2)}`
export const believerPrice = (price) => price * (1 - BELIEVER_DISCOUNT)
