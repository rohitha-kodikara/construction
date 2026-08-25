const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_REGEX = /^[+()\-\s\d]{7,20}$/

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value ?? '').trim())
}

export function isValidPhone(value) {
  return PHONE_REGEX.test(String(value ?? '').trim())
}

export function isRequired(value) {
  return String(value ?? '').trim().length > 0
}