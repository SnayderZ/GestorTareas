import { UserRepository } from '../../domain/repositories/UserRepository.js';
import { User } from '../../domain/entities/User.js';

export class PostgresUserRepository extends UserRepository {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async create({ email, passwordHash }) {
    const result = await this.pool.query(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, password_hash, created_at`,
      [email, passwordHash]
    );

    const row = result.rows[0];
    return new User({
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      createdAt: row.created_at
    });
  }

  async findByEmail(email) {
    const result = await this.pool.query(
      `SELECT id, email, password_hash, created_at FROM users WHERE email = $1 LIMIT 1`,
      [email]
    );

    const row = result.rows[0];
    if (!row) return null;

    return new User({
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      createdAt: row.created_at
    });
  }

  async findById(id) {
    const result = await this.pool.query(
      `SELECT id, email, password_hash, created_at FROM users WHERE id = $1 LIMIT 1`,
      [id]
    );

    const row = result.rows[0];
    if (!row) return null;

    return new User({
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      createdAt: row.created_at
    });
  }
}
