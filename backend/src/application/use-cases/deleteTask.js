import { NotFoundError } from '../../shared/errors.js';

export const buildDeleteTask = ({ taskRepository }) => {
  return async ({ userId, taskId }) => {
    const removed = await taskRepository.remove(taskId, userId);
    if (!removed) throw new NotFoundError('Tarea no encontrada');
    return { deleted: true };
  };
};
