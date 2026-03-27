import { NotFoundError, ValidationError } from '../../shared/errors.js';

export const buildUpdateTask = ({ taskRepository, updateTaskSchema }) => {
  return async ({ userId, taskId, payload }) => {
    const parsed = updateTaskSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }

    const task = await taskRepository.findByIdAndUserId(taskId, userId);
    if (!task) throw new NotFoundError('Tarea no encontrada');

    return taskRepository.update(taskId, userId, parsed.data);
  };
};
