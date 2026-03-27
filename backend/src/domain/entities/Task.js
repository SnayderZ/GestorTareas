export class Task {
  constructor({ id, userId, title, description, status, dueDate, createdAt, updatedAt }) {
    this.id = id;
    this.userId = userId;
    this.title = title;
    this.description = description;
    this.status = status;
    this.dueDate = dueDate;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
