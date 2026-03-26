import jwt from 'jsonwebtoken';
import { config } from '../../shared/config.js';

export const tokenService = {
  signAccessToken(payload) {
    return jwt.sign(payload, config.jwtSecret, { expiresIn: '2h' });
  },

  verifyAccessToken(token) {
    return jwt.verify(token, config.jwtSecret);
  }
};
