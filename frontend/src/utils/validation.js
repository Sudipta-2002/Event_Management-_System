const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^\+?[0-9\s-]{10,15}$/

export function isValidEmail(email) {
  return emailRegex.test(String(email).trim().toLowerCase())
}

export function isValidPhone(phone) {
  const value = String(phone).trim()
  const digits = value.replace(/\D/g, '')
  return phoneRegex.test(value) && digits.length >= 10 && digits.length <= 15
}

export function todayDate() {
  return new Date().toISOString().slice(0, 10)
}

export function isFutureOrToday(date) {
  return Boolean(date) && date >= todayDate()
}

export function validateAuth(form, login) {
  if (!login && form.name.trim().length < 2) {
    return 'Name must be at least 2 characters.'
  }

  if (!isValidEmail(form.email)) {
    return 'Enter a valid email address.'
  }

  if (!login && !isValidPhone(form.phone)) {
    return 'Enter a valid phone number.'
  }

  if (form.password.length < 6) {
    return 'Password must be at least 6 characters.'
  }

  return ''
}

export function validateBooking(form) {
  if (form.customer.trim().length < 2) {
    return 'Full name must be at least 2 characters.'
  }

  if (!isValidPhone(form.phone)) {
    return 'Enter a valid phone number.'
  }

  if (!isValidEmail(form.email)) {
    return 'Enter a valid email address.'
  }

  if (!isFutureOrToday(form.date)) {
    return 'Select today or a future event date.'
  }

  if (!form.eventTime) {
    return 'Select an event time.'
  }

  if (!Number(form.guests) || Number(form.guests) <= 0) {
    return 'Guest count must be greater than 0.'
  }

  if (form.venue.trim().length < 2) {
    return 'Venue or city must be at least 2 characters.'
  }

  if (form.notes.trim().length < 5) {
    return 'Notes must be at least 5 characters.'
  }

  return ''
}
