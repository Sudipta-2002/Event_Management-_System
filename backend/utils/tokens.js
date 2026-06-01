import jwt from 'jsonwebtoken'

export function createToken(user) {
  return jwt.sign(
    {
      id: String(user._id),
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' },
  )
}

export function userPayload(user, token) {
  return {
    token,
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  }
}
