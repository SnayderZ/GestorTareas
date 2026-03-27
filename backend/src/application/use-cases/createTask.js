import { ValidationError } from '../../shared/errors.js';

export const buildCreateTask = ({ taskRepository, createTaskSchema }) => {
  return async ({ userId, payload }) => {
    const parsed = createTaskSchema.safeParse(payload);
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }

    return taskRepository.create({ userId, ...parsed.data });
  };
};
