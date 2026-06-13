import { errorText } from '@/constants/menuFormConstants.js'

export function validateMenuForm(form) {
  if (!String(form.name).trim()) {
    return { valid: false, error: errorText.emptyName }
  }

  if (!String(form.description).trim()) {
    return { valid: false, error: errorText.emptyDescription }
  }

  const price = Number(form.price)
  if (!form.price || Number.isNaN(price) || price <= 0) {
    return { valid: false, error: errorText.invalidPrice }
  }

  return { valid: true, error: '' }
}
