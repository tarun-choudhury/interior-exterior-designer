import { jwtVerify, SignJWT } from 'jose'

const tokenMaxAge = 60 * 60 * 24

const getSecret = () => {
  const secret = process.env.TOKEN_SECRET
  if (!secret) throw new Error('TOKEN_SECRET is not set')
  return new TextEncoder().encode(secret)
}

const signToken = async (email: string) => {
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(getSecret())
  return token
}

const verifyToken = async (token: string | undefined) => {
  if (!token) return false
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ['HS256']
    })
    return payload.email === process.env.EMAIL
  } catch (error: any) {
    return false
  }
}

export { signToken, tokenMaxAge, verifyToken }
