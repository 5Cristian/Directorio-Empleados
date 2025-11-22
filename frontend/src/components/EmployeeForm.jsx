import React, { useState } from 'react';

function EmployeeForm({ onCreate }) {
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !role.trim()) {
      alert('Por favor llena todos los campos');
      return;
    }

    onCreate({ fullName, role });
    setFullName('');
    setRole('');
  };

  // Opciones de cargos predefinidos
  const roles = [
    'Desarrollador',
    'Diseñador',
    'QA',
    'Project Manager',
    'Soporte Técnico',
    'Administrador de Sistemas',
  ];

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Nombre Completo</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Ej: Juan Pérez"
        />
      </div>

      <div className="form-group">
        <label>Cargo (Role)</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Selecciona un cargo</option>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <button type="submit">Guardar</button>
    </form>
  );
}

export default EmployeeForm;

