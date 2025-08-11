// src/components/UserForm.js
import React, { useState } from 'react';

/**
 * Componente funcional para el formulario de registro de un nuevo usuario.
 * @param {function} onAddUser Función que se ejecuta al registrar un nuevo usuario.
 */
function UserForm({ onAddUser }) {
  // Estados para cada campo del formulario usando el hook useState
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuarioAcceso, setUsuarioAcceso] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('');

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto de recargar la página

    // Validación simple de que todos los campos están llenos
    if (!nombreCompleto || !usuarioAcceso || !tipoUsuario) {
      alert('Todos los campos son obligatorios.');
      return;
    }

    // Se crea un nuevo objeto de usuario con los datos del formulario
    const newUser = {
      nombreCompleto: nombreCompleto,
      usuarioAcceso: usuarioAcceso,
      tipoUsuario: tipoUsuario,
    };

    // Se llama a la función pasada por las props para agregar el usuario
    onAddUser(newUser);

    // Se resetean los campos del formulario después del envío
    setNombreCompleto('');
    setUsuarioAcceso('');
    setTipoUsuario('');
  };

  return (
    <div className="user-form-container">
      <h2>Registrar Revisor</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre Completo:</label>
          <input
            type="text"
            value={nombreCompleto}
            onChange={(e) => setNombreCompleto(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Usuario de Acceso:</label>
          <input
            type="text"
            value={usuarioAcceso}
            onChange={(e) => setUsuarioAcceso(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Tipo de Usuario:</label>
          <select
            value={tipoUsuario}
            onChange={(e) => setTipoUsuario(e.target.value)}
            required
          >
            <option value="">Seleccione...</option>
            <option value="Administrador">Administrador</option>
            <option value="Revisor">Revisor</option>
            <option value="Supervisor de campo">Supervisor de campo</option>
            <option value="Coordinador">Coordinador</option>
            <option value="Director">Director</option>
          </select>
        </div>
        <button type="submit">Registrar Revisor</button>
      </form>
    </div>
  );
}

export default UserForm;