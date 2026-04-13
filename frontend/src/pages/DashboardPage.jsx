import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Button, Alert, Loader } from '../components/CommonComponents';
import { TaskForm } from '../components/TaskForm';
import { TaskItem } from '../components/TaskItem';
import { TaskFilters } from '../components/TaskFilters';
import { taskService, authService } from '../services/api';
import { tokenManager } from '../utils/helpers';
import styles from './Dashboard.module.css';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userRes, tasksRes, statsRes] = await Promise.all([
        authService.getProfile(),
        taskService.getAllTasks(),
        taskService.getStatistics(),
      ]);
      setUser(userRes.data);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (error) {
      setAlert({ type: 'error', message: 'Error al cargar datos' });
      setLoading(false);
    }
  };

  const handleTasksChanged = async () => {
    await loadData();
    setShowForm(false);
    setEditingTask(null);
    setAlert({ type: 'success', message: '✓ Tarea guardada exitosamente' });
  };

  const handleTaskDeleted = async () => {
    await loadData();
    setAlert({ type: 'success', message: '✓ Tarea eliminada' });
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleLogout = () => {
    tokenManager.removeTokens();
    navigate('/login');
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = !filters.status || task.status === filters.status;
    const matchesSearch = !filters.search || task.title.toLowerCase().includes(filters.search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  if (loading) return <Loader />;

  return (
    <Container className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1>🚀 To-Do Pro</h1>
          <p>Bienvenido, {user?.first_name || user?.username}!</p>
        </div>
        <Button variant="danger" onClick={handleLogout}>
          Cerrar Sesión
        </Button>
      </div>

      {/* Alert */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Estadísticas */}
      {stats && (
        <div className={styles.statsGrid}>
          <Card className={styles.statCard}>
            <h3>{stats.total}</h3>
            <p>Total de Tareas</p>
          </Card>
          <Card className={styles.statCard}>
            <h3>{stats.pending}</h3>
            <p>Pendientes</p>
          </Card>
          <Card className={styles.statCard}>
            <h3>{stats.in_progress}</h3>
            <p>En Progreso</p>
          </Card>
          <Card className={styles.statCard}>
            <h3>{stats.completed}</h3>
            <p>Completadas</p>
          </Card>
        </div>
      )}

      <div className={styles.content}>
        {/* Área de Formulario */}
        <div className={styles.sidebar}>
          {!showForm ? (
            <Card>
              <Button size="lg" onClick={() => setShowForm(true)} style={{ width: '100%' }}>
                ➕ Nueva Tarea
              </Button>
            </Card>
          ) : (
            <TaskForm
              onTaskCreated={handleTasksChanged}
              editingTask={editingTask}
              onCancel={handleCancel}
            />
          )}
        </div>

        {/* Área de Tareas */}
        <div className={styles.main}>
          <TaskFilters onFilter={setFilters} />

          {filteredTasks.length === 0 ? (
            <Card>
              <p className={styles.emptyMessage}>
                📭 No hay tareas para mostrar
              </p>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onTaskUpdated={handleTasksChanged}
                onEdit={handleEdit}
                onDelete={handleTaskDeleted}
              />
            ))
          )}
        </div>
      </div>
    </Container>
  );
};
