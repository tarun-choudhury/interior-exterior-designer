const priceFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

// Unmigrated prices such as 'call us' read back as null
const formatPrice = (price: number | string | null | undefined) => {
  const value = Number(price)
  if (price === null || price === undefined || price === '' || isNaN(value))
    return 'Price on request'
  return priceFormat.format(value)
}

export default formatPrice
