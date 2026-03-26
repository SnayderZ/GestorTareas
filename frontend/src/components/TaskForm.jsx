import { useState } from 'react';

export function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        onCreate({ title, description });
        setTitle('');
        setDescription('');
      }}
    >
      <h3>Nueva tarea</h3>
      <label>
        Título
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} />
      </label>
      <label>
        Descripción
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} />
      </label>
      <button type="submit">Guardar</button>
    </form>
  );
}
