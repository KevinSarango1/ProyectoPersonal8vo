import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card, Container, Alert } from '../components/CommonComponents';
import { authService } from '../services/api';
import { tokenManager, validateEmail } from '../utils/helpers';
import styles from './Auth.module.css';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    first_name: '',
    last_name: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.username) newErrors.username = 'Usuario es requerido';
    if (!formData.email) newErrors.email = 'Email es requerido';
    else if (!validateEmail(formData.email)) newErrors.email = 'Email inválido';
    if (!formData.password) newErrors.password = 'Contraseña es requerida';
    else if (formData.password.length < 8) newErrors.password = 'Contraseña debe tener al menos 8 caracteres';
    if (formData.password !== formData.password_confirm) {
      newErrors.password_confirm = 'Las contraseñas no coinciden';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await authService.register(formData);
      const loginResponse = await authService.login(formData.username, formData.password);
      const { access, refresh } = loginResponse.data;
      tokenManager.setTokens(access, refresh);
      navigate('/dashboard');
    } catch (error) {
      setAlert({ type: 'error', message: error.response?.data?.username?.[0] || 'Error al registrarse' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className={styles.authContainer}>
      <Card className={styles.authCard}>
        <h1>🚀 To-Do Pro</h1>
        <h2>Crear Cuenta</h2>

        {alert && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            type="text"
            name="username"
            placeholder="Usuario"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
          />
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Input
            type="text"
            name="first_name"
            placeholder="Nombre (opcional)"
            value={formData.first_name}
            onChange={handleChange}
          />
          <Input
            type="text"
            name="last_name"
            placeholder="Apellido (opcional)"
            value={formData.last_name}
            onChange={handleChange}
          />
          <Input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Input
            type="password"
            name="password_confirm"
            placeholder="Confirmar Contraseña"
            value={formData.password_confirm}
            onChange={handleChange}
            error={errors.password_confirm}
          />
          <Button type="submit" disabled={loading} size="lg">
            {loading ? 'Registrando...' : 'Registrarse'}
          </Button>
        </form>

        <p className={styles.toggleText}>
          ¿Ya tienes cuenta?{' '}
          <span onClick={() => navigate('/login')} className={styles.link}>
            Inicia sesión aquí
          </span>
        </p>
      </Card>
    </Container>
  );
};
