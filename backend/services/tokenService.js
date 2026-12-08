import jwt from "jsonwebtoken";

const JWT_SECRET = "super_secret_key_123";
const JWT_EXPIRES_IN = "24h";

class TokenService {
  generateToken(id) {
    return jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

  validateAccessToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return null;
    }
  }

  // Добавьте метод, который ищет токен в заголовках
  extractToken(req) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      return authHeader.split(" ")[1];
    }
    return null;
  }
}

export default new TokenService();