import { useState } from 'react';
import { Card, Button } from './CommonComponents';
import { taskService } from '../services/api';
import { formatDate } from '../utils/helpers';
import styles from './TaskItem.module.css';

const statusLabels = {
  pending: 'Pendiente',
  in_progress: 'En Progreso',
  completed: 'Completada',
};

const statusColors = {
  pending: '#ff9800',
  in_progress: '#2196f3',
  completed: '#4caf50',
};

export const TaskItem = ({ task, onTaskUpdated, onEdit, onDelete }) => {
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      await taskService.toggleComplete(task.id);
      onTaskUpdated?.();
    } catch (error) {
      console.error('Error al marcar tarea:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
      try {
        await taskService.deleteTask(task.id);
        onDelete?.();
      } catch (error) {
        console.error('Error al eliminar tarea:', error);
      }
    }
  };

  return (
    <Card className={styles.taskItem}>
      <div className={styles.taskHeader}>
        <h3 className={task.completed ? styles.completed : ''}>{task.title}</h3>
        <span className={styles.status} style={{ backgroundColor: statusColors[task.status] }}>
          {statusLabels[task.status]}
        </span>
      </div>
      {task.description && <p className={styles.description}>{task.description}</p>}
      {task.due_date && (
        <p className={styles.dueDate}>
          📅 {formatDate(task.due_date)}
        </p>
      )}
      <div className={styles.actions}>
        <Button
          size="sm"
          variant={task.completed ? 'success' : 'secondary'}
          onClick={handleToggleComplete}
          disabled={loading}
        >
          {task.completed ? '✓ Completada' : 'Marcar Completa'}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onEdit(task)}>
          Editar
        </Button>
        <Button size="sm" variant="danger" onClick={handleDelete}>
          Eliminar
        </Button>
      </div>
    </Card>
  );
};
