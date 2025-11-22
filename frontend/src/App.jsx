import React, { useEffect, useState } from 'react';
import { getEmployees, createEmployee } from './api';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError('Error al cargar empleados');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Aplica la clase de modo oscuro al body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleCreateEmployee = async (employeeData) => {
    try {
      setError('');
      const newEmployee = await createEmployee(employeeData);
      setEmployees((prev) => [...prev, newEmployee]);
    } catch (err) {
      console.error(err);
      setError('Error al crear empleado');
    }
  };

  // Estadísticas
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.isActive).length;
  const rolesCount = new Set(employees.map((e) => e.role)).size;

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <div className="page-wrapper">
      {/* Barra superior */}
      <header className="top-bar">
        <div className="logo-circle">DE</div>
        <span className="top-bar-title">Directorio de Empleados</span>

        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
        >
          {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
        </button>
      </header>

      {/* Contenedor principal */}
      <main className="app-shell fade-in">
        <div className="app-header">
          <div>
            <h1>Directorio de Empleados</h1>
            <p className="subtitle">
              Registra y consulta rápidamente los empleados de la organización.
            </p>
          </div>
          <span className="badge">“Impulsando equipos, potenciando resultados.”</span>
        </div>

        {/* Barra de estadísticas */}
        <section className="stats-bar">
          <div className="stat-card">
            <span className="stat-label">Total empleados</span>
            <span className="stat-value">{totalEmployees}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Empleados activos</span>
            <span className="stat-value">{activeEmployees}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Roles registrados</span>
            <span className="stat-value">{rolesCount}</span>
          </div>
        </section>

        <section className="app-content">
          <EmployeeForm onCreate={handleCreateEmployee} />

          {error && <div className="error">{error}</div>}
          {loading ? (
            <p className="loading-text">Cargando empleados...</p>
          ) : (
            <EmployeeList employees={employees} />
          )}
        </section>
      </main>

      {/* Footer profesional */}
      <footer className="app-footer">
        <span>© 2025 · Directorio de Empleados</span>
        <span className="footer-techs">Construido con NestJS + React + TypeORM</span>
      </footer>
    </div>
  );
}

export default App;
