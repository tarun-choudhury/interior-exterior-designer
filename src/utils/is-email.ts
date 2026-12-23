// The characters mail servers accept before the @, split by single dots
const localFormat = /^[\w!#$%&'*+/=?^`{|}~-]+(?:\.[\w!#$%&'*+/=?^`{|}~-]+)*$/
const domainFormat =
  /^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+(?:[a-z]{2,63}|xn--[a-z\d-]{0,58}[a-z\d])$/i

// Shared by both enquiry forms and /api/email, use the trimmed address after it passes
const isEmail = (email: unknown) => {
  if (typeof email !== 'string') return false

  const address = email.trim()
  const [local, domain, ...rest] = address.split('@')
  return (
    address.length <= 254 &&
    rest.length === 0 &&
    local.length <= 64 &&
    localFormat.test(local) &&
    domainFormat.test(domain)
  )
}

export default isEmail
