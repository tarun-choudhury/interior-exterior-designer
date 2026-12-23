const separators = /[\s.()[\]\-\u2010-\u2015]/g
// 10 digits with the area code for landlines, after an optional 0, 91 or +91
const indianFormat = /^(?:\+91|91|0)?([1-9]\d{9})$/
const foreignFormat = /^\+(?!91)([1-9]\d{7,14})$/
// One digit repeated or a straight run, such as 9999999999 or 1234567890
const madeUp = /^(?:(\d)\1+|1234567890|9876543210)$/

// Shared by the enquiry form and /api/email, an empty value passes because the field is optional
const isOptionalPhone = (phone: unknown) => {
  if (phone === undefined || phone === null) return true
  else if (typeof phone !== 'string') return false
  else if (!phone.trim()) return true

  const number = phone.replace(separators, '')
  const match = number.match(indianFormat) || number.match(foreignFormat)
  return !!match && !madeUp.test(match[1])
}

export default isOptionalPhone
