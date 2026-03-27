import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from '../hooks/useAuth';
import { AuthForm } from '../components/AuthForm';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';

export function App() {
  const [mode, setMode] = useState('login');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const { token, user, login, register, logout } = useAuth();

  async function loadTasks() {
    if (!token) return;
    const data = await apiRequest('/tasks', { token });
    setTasks(data);
  }

  useEffect(() => {
    loadTasks().catch((err) => setError(err.message));
  }, [token]);

  const handleAuth = async (email, password) => {
    setError('');
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreate = async (payload) => {
    try {
      await apiRequest('/tasks', { method: 'POST', token, body: payload });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await apiRequest(`/tasks/${id}`, { method: 'PATCH', token, body: { status } });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/tasks/${id}`, { method: 'DELETE', token });
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container">
      <h1>Gestor de Tareas Seguro</h1>
      {error && <p className="error">{error}</p>}

      {!token ? (
        <>
          <AuthForm mode={mode} onSubmit={handleAuth} />
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="link">
            {mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </>
      ) : (
        <>
          <div className="row spread card">
            <p>Sesión: {user?.email}</p>
            <button onClick={logout}>Cerrar sesión</button>
          </div>
          <TaskForm onCreate={handleCreate} />
          <TaskList tasks={tasks} onStatusChange={handleStatus} onDelete={handleDelete} />
        </>
      )}
    </main>
  );
}
