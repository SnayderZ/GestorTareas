import { TaskRepository } from '../../domain/repositories/TaskRepository.js';
import { Task } from '../../domain/entities/Task.js';

const toTask = (row) =>
  new Task({
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    status: row.status,
    dueDate: row.due_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  });

export class PostgresTaskRepository extends TaskRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async create({ userId, title, description = '', dueDate = null }) {
    const result = await this.pool.query(
      `INSERT INTO tasks (user_id, title, description, due_date)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, title, description, dueDate]
    );
    return toTask(result.rows[0]);
  }

  async findByUserId(userId) {
    const result = await this.pool.query(
      `SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows.map(toTask);
  }

  async findByIdAndUserId(id, userId) {
    const result = await this.pool.query(
      `SELECT * FROM tasks WHERE id = $1 AND user_id = $2 LIMIT 1`,
      [id, userId]
    );

    if (!result.rows[0]) return null;
    return toTask(result.rows[0]);
  }

  async update(id, userId, payload) {
    const fields = [];
    const values = [];
    let count = 1;

    for (const [key, value] of Object.entries(payload)) {
      const dbKey = key === 'dueDate' ? 'due_date' : key;
      fields.push(`${dbKey} = $${count}`);
      values.push(value);
      count += 1;
    }

    if (fields.length === 0) {
      return this.findByIdAndUserId(id, userId);
    }

    values.push(id, userId);

    const result = await this.pool.query(
      `UPDATE tasks
       SET ${fields.join(', ')}, updated_at = NOW()
       WHERE id = $${count} AND user_id = $${count + 1}
       RETURNING *`,
      values
    );

    return result.rows[0] ? toTask(result.rows[0]) : null;
  }

  async remove(id, userId) {
    const result = await this.pool.query(`DELETE FROM tasks WHERE id = $1 AND user_id = $2`, [id, userId]);
    return result.rowCount > 0;
  }
}
