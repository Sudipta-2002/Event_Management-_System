const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^\+?[0-9\s-]{10,15}$/
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/

export function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function isValidEmail(email) {
  return emailRegex.test(cleanString(email).toLowerCase())
}

export function isValidPhone(phone) {
  const value = cleanString(phone)
  const digits = value.replace(/\D/g, '')
  return phoneRegex.test(value) && digits.length >= 10 && digits.length <= 15
}

export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6
}

export function isValidDate(date) {
  const value = cleanString(date)
  if (!value) {
    return false
  }

  const selected = new Date(`${value}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return !Number.isNaN(selected.getTime()) && selected >= today
}

export function isValidTime(time) {
  return timeRegex.test(cleanString(time))
}

export function isPositiveNumber(value) {
  return Number(value) > 0
}
