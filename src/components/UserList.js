// src/components/UserList.js
import React from 'react';

/**
 * Componente funcional para mostrar la lista de usuarios en una tabla.
 * @param {Array<Object>} users Lista de objetos de usuarios a mostrar.
 */
function UserList({ users }) {
  return (
    <div className="user-list-container">
      <h2>Revisores Registrados</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre Completo</th>
            <th>Usuario de Acceso</th>
            <th>Tipo de Usuario</th>
          </tr>
        </thead>
        <tbody>
          {/* Se mapea la lista de usuarios para crear una fila por cada uno */}
          {users.map((user, index) => (
            <tr key={index}>
              <td>{index + 1}</td> {/* ID temporal para la demostración */}
              <td>{user.nombreCompleto}</td>
              <td>{user.usuarioAcceso}</td>
              <td>{user.tipoUsuario}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;