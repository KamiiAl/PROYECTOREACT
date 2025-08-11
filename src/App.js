// src/App.js
import React, { useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './App.css'; // Importamos un archivo CSS para estilos básicos

function App() {
  // Estado para almacenar la lista de usuarios
  const [users, setUsers] = useState([]);

  // Función para agregar un nuevo usuario a la lista
  const handleAddUser = (newUser) => {
    // Se agrega el nuevo usuario al estado
    setUsers([...users, newUser]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Gestión de Usuarios</h1>
      </header>
      <main>
        {/* Se renderiza el formulario de registro y se le pasa la función para agregar usuarios */}
        <UserForm onAddUser={handleAddUser} />
        <hr />
        {/* Se renderiza la lista de usuarios y se le pasa el estado de usuarios */}
        <UserList users={users} />
      </main>
    </div>
  );
}

export default App;