import { orderErrorText } from '@/constants/orderFormConstants.js'

export function validateOrderForm(form, cart) {
  if (!cart.length) {
    return { valid: false, error: orderErrorText.emptyCart }
  }
  if (!String(form.customerId).trim()) {
    return { valid: false, error: orderErrorText.emptyCustomer }
  }
  if (!String(form.deliveryAddress).trim()) {
    return { valid: false, error: orderErrorText.emptyAddress }
  }
  if (!String(form.phoneNumber).trim()) {
    return { valid: false, error: orderErrorText.emptyPhone }
  }
  return { valid: true, error: '' }
}
