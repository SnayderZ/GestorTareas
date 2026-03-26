import { Router } from 'express';

export const buildAuthRoutes = ({ authController }) => {
  const router = Router();

  router.post('/register', authController.register);
  router.post('/login', authController.login);

  return router;
};
