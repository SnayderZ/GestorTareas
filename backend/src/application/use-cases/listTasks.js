export const buildListTasks = ({ taskRepository }) => {
  return async ({ userId }) => taskRepository.findByUserId(userId);
};
