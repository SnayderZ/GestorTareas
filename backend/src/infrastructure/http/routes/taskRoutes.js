import { Router } from 'express';

export const buildTaskRoutes = ({ taskController, authMiddleware }) => {
  const router = Router();

  router.use(authMiddleware);
  router.get('/', taskController.list);
  router.post('/', taskController.create);
  router.patch('/:id', taskController.update);
  router.delete('/:id', taskController.delete);

  return router;
};
