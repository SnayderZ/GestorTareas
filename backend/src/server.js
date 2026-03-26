import { config } from './shared/config.js';
import { pool } from './infrastructure/db/pool.js';
import { PostgresUserRepository } from './infrastructure/repositories/PostgresUserRepository.js';
import { PostgresTaskRepository } from './infrastructure/repositories/PostgresTaskRepository.js';
import { passwordService } from './application/services/passwordService.js';
import { tokenService } from './application/services/tokenService.js';
import { registerSchema, loginSchema } from './application/dto/authSchemas.js';
import { createTaskSchema, updateTaskSchema } from './application/dto/taskSchemas.js';
import { buildRegisterUser } from './application/use-cases/registerUser.js';
import { buildLoginUser } from './application/use-cases/loginUser.js';
import { buildCreateTask } from './application/use-cases/createTask.js';
import { buildListTasks } from './application/use-cases/listTasks.js';
import { buildUpdateTask } from './application/use-cases/updateTask.js';
import { buildDeleteTask } from './application/use-cases/deleteTask.js';
import { buildAuthController } from './infrastructure/http/controllers/authController.js';
import { buildTaskController } from './infrastructure/http/controllers/taskController.js';
import { buildAuthMiddleware } from './infrastructure/http/middlewares/authMiddleware.js';
import { buildAuthRoutes } from './infrastructure/http/routes/authRoutes.js';
import { buildTaskRoutes } from './infrastructure/http/routes/taskRoutes.js';
import { buildApp } from './infrastructure/http/app.js';

const userRepository = new PostgresUserRepository(pool);
const taskRepository = new PostgresTaskRepository(pool);

const registerUser = buildRegisterUser({ userRepository, passwordService, tokenService, registerSchema });
const loginUser = buildLoginUser({ userRepository, passwordService, tokenService, loginSchema });
const createTask = buildCreateTask({ taskRepository, createTaskSchema });
const listTasks = buildListTasks({ taskRepository });
const updateTask = buildUpdateTask({ taskRepository, updateTaskSchema });
const deleteTask = buildDeleteTask({ taskRepository });

const authController = buildAuthController({ registerUser, loginUser });
const taskController = buildTaskController({ createTask, listTasks, updateTask, deleteTask });
const authMiddleware = buildAuthMiddleware({ tokenService });

const authRoutes = buildAuthRoutes({ authController });
const taskRoutes = buildTaskRoutes({ taskController, authMiddleware });

const app = buildApp({ authRoutes, taskRoutes });

app.listen(config.port, () => {
  console.log(`API escuchando en http://localhost:${config.port}`);
});
