import { useState } from 'react';
import { Input, Button, Card } from './CommonComponents';
import styles from './TaskFilters.module.css';

export const TaskFilters = ({ onFilter, onSearch }) => {
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setStatus(value);
    onFilter({ status: value, search });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onFilter({ status, search: value });
  };

  const handleClear = () => {
    setStatus('');
    setSearch('');
    onFilter({ status: '', search: '' });
  };

  return (
    <Card className={styles.filters}>
      <h3>Filtrar Tareas</h3>
      <div className={styles.filterGroup}>
        <Input
          type="text"
          placeholder="Buscar por título..."
          value={search}
          onChange={handleSearchChange}
        />
        <select value={status} onChange={handleStatusChange} className={styles.select}>
          <option value="">Todos los estados</option>
          <option value="pending">Pendiente</option>
          <option value="in_progress">En Progreso</option>
          <option value="completed">Completada</option>
        </select>
        <Button size="sm" variant="secondary" onClick={handleClear}>
          Limpiar Filtros
        </Button>
      </div>
    </Card>
  );
};
