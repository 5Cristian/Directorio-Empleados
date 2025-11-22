import React from 'react';

function getInitials(fullName = '') {
  const parts = fullName.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (
    (parts[0].charAt(0) || '') + (parts[parts.length - 1].charAt(0) || '')
  ).toUpperCase();
}

function EmployeeList({ employees }) {
  if (employees.length === 0) {
    return <p>No hay empleados registrados todavía.</p>;
  }

  return (
    <div className="employee-list">
      {employees.map((emp, index) => (
        <div
          key={emp.id}
          className="employee-card card-animate"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="employee-card-header">
            <div className="avatar-circle">
              {getInitials(emp.fullName)}
            </div>
            <div>
              <h3>{emp.fullName}</h3>
              <p className="employee-role">Cargo: {emp.role}</p>
            </div>
          </div>

          <p>
            <strong>Estado: </strong>
            <span className={emp.isActive ? 'active' : 'inactive'}>
              {emp.isActive ? 'Activo' : 'Inactivo'}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;

