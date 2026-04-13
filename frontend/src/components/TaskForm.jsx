import { useState } from 'react';
import { Button, Input, Card } from './CommonComponents';
import { taskService } from '../services/api';
import styles from './TaskForm.module.css';

export const TaskForm = ({ onTaskCreated, editingTask = null, onCancel = null }) => {
  const [formData, setFormData] = useState(editingTask || {
    title: '',
    description: '',
    status: 'pending',
    due_date: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Título es requerido';
    if (formData.due_date && new Date(formData.due_date) < new Date()) {
      newErrors.due_date = 'La fecha no puede ser anterior a hoy';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (editingTask?.id) {
        await taskService.updateTask(editingTask.id, formData);
      } else {
        await taskService.createTask(formData);
      }
      onTaskCreated?.();
      setFormData({ title: '', description: '', status: 'pending', due_date: '' });
    } catch (error) {
      setErrors({ submit: 'Error al guardar la tarea' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2>{editingTask ? 'Editar Tarea' : 'Nueva Tarea'}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input
          type="text"
          name="title"
          placeholder="Título de la tarea"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
        />
        <textarea
          name="description"
          placeholder="Descripción (opcional)"
          value={formData.description}
          onChange={handleChange}
          className={styles.textarea}
        />
        <select name="status" value={formData.status} onChange={handleChange} className={styles.select}>
          <option value="pending">Pendiente</option>
          <option value="in_progress">En Progreso</option>
          <option value="completed">Completada</option>
        </select>
        <Input
          type="datetime-local"
          name="due_date"
          value={formData.due_date}
          onChange={handleChange}
          error={errors.due_date}
        />
        {errors.submit && <p className={styles.error}>{errors.submit}</p>}
        <div className={styles.buttonGroup}>
          <Button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</Button>
          {onCancel && <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>}
        </div>
      </form>
    </Card>
  );
};
