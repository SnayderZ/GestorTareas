export function TaskList({ tasks, onStatusChange, onDelete }) {
  return (
    <section className="card">
      <h3>Tareas</h3>
      {!tasks.length ? (
        <p>Sin tareas aún.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id}>
              <div>
                <strong>{task.title}</strong>
                <p>{task.description}</p>
                <small>Estado: {task.status}</small>
              </div>
              <div className="row">
                <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
                  <option value="pending">Pendiente</option>
                  <option value="in_progress">En progreso</option>
                  <option value="done">Hecha</option>
                </select>
                <button onClick={() => onDelete(task.id)} className="danger">
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
