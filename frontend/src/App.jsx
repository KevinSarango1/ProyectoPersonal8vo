import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { tokenManager } from './utils/helpers';
import './styles/global.css';

// Componente para proteger rutas
const ProtectedRoute = ({ children }) => {
  return tokenManager.isAuthenticated() ? children : <Navigate to="/login" />;
};

function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simular carga de datos globales
    setIsReady(true);
  }, []);

  if (!isReady) {
    return <div>Cargando...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
