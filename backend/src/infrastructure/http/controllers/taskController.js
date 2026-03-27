export const buildTaskController = ({ createTask, listTasks, updateTask, deleteTask }) => ({
  create: async (req, res, next) => {
    try {
      const task = await createTask({ userId: req.user.id, payload: req.body });
      return res.status(201).json(task);
    } catch (err) {
      return next(err);
    }
  },

  list: async (req, res, next) => {
    try {
      const tasks = await listTasks({ userId: req.user.id });
      return res.status(200).json(tasks);
    } catch (err) {
      return next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const task = await updateTask({
        userId: req.user.id,
        taskId: req.params.id,
        payload: req.body
      });
      return res.status(200).json(task);
    } catch (err) {
      return next(err);
    }
  },

  delete: async (req, res, next) => {
    try {
      const result = await deleteTask({ userId: req.user.id, taskId: req.params.id });
      return res.status(200).json(result);
    } catch (err) {
      return next(err);
    }
  }
});
