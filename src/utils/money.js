// Amounts stay strings from the API to the screen, because JavaScript numbers
// cannot hold every decimal value exactly.
export const formatMoney = (amount, currency = 'SGD') =>
  new Intl.NumberFormat('en-SG', { style: 'currency', currency }).format(amount)

// The same rule the API uses, checked here for faster feedback.
export const isValidAmount = (text) => /^\d{1,12}(\.\d{1,2})?$/.test(text) && /[1-9]/.test(text)
