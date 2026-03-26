import { AuthError } from '../../../shared/errors.js';

export const buildAuthMiddleware = ({ tokenService }) => {
  return (req, _res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      return next(new AuthError('Token requerido'));
    }

    const token = auth.slice(7);

    try {
      const payload = tokenService.verifyAccessToken(token);
      req.user = { id: payload.sub, email: payload.email };
      return next();
    } catch {
      return next(new AuthError('Token inválido o expirado'));
    }
  };
};
