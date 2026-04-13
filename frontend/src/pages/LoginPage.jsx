import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card, Container, Alert } from '../components/CommonComponents';
import { authService } from '../services/api';
import { tokenManager } from '../utils/helpers';
import styles from './Auth.module.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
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
    if (!formData.password) newErrors.password = 'Contraseña es requerida';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      console.log('Intentando login con:', formData.username);
      const response = await authService.login(formData.username, formData.password);
      console.log('Respuesta de login:', response.data);
      
      // Validar que la respuesta tiene los tokens
      const { access, refresh } = response.data;
      
      if (!access || !refresh) {
        throw new Error('Respuesta inválida del servidor: faltan tokens');
      }
      
      // Validar que son strings válidos (básica validación de JWT)
      if (typeof access !== 'string' || typeof refresh !== 'string') {
        throw new Error('Tokens inválidos');
      }
      
      tokenManager.setTokens(access, refresh);
      console.log('✅ Tokens guardados. Navegando al dashboard...');
      navigate('/dashboard');
    } catch (error) {
      console.error('❌ Error de login completo:', error);
      console.error('Respuesta del servidor:', error.response);
      
      let errorMessage = 'Usuario o contraseña incorrectos';
      
      if (error.message === 'Network Error' || error.code === 'ECONNABORTED') {
        errorMessage = '❌ No se puede conectar con el servidor. ¿Está Django corriendo?';
      } else if (error.response?.status === 0) {
        errorMessage = '❌ Error de conexión. Verifica que Django está en http://localhost:8000';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.response?.data?.non_field_errors?.[0]) {
        errorMessage = error.response.data.non_field_errors[0];
      }
      
      setAlert({ type: 'error', message: errorMessage });
      // NO navega si hay error
      tokenManager.removeTokens();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className={styles.authContainer}>
      <Card className={styles.authCard}>
        <h1>🚀 To-Do Pro</h1>
        <h2>Iniciar Sesión</h2>
        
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
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Button type="submit" disabled={loading} size="lg">
            {loading ? 'Iniciando...' : 'Iniciar Sesión'}
          </Button>
        </form>

        <p className={styles.toggleText}>
          ¿No tienes cuenta?{' '}
          <span onClick={() => navigate('/register')} className={styles.link}>
            Regístrate aquí
          </span>
        </p>
      </Card>
    </Container>
  );
};
