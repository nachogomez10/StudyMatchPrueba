import { useState, useEffect } from "react"; // hooks de React para estado y efectos
import Login from "./components/Login"; // componente de login
import Match from "./components/Match"; // componente de matching
import "./styles/App.css"; // estilos CSS

function App() {

  const [user, setUser] = useState(null); 
  // estado que guarda el usuario logueado (null = no logueado)

  useEffect(() => {
    const savedUser = localStorage.getItem("user"); 
    // busca si hay un usuario guardado en el navegador

    if (savedUser) {
      setUser(JSON.parse(savedUser)); 
      // si existe, lo convierte de string a objeto y lo guarda en el estado
    }
  }, []); 
  // se ejecuta solo una vez cuando carga la app

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    // elimina el usuario guardado del navegador

    setUser(null); 
    // vuelve el estado a null → desloguea
  };

  return (
    <div className="app"> {/* contenedor principal */}

      {!user ? ( 
        // si NO hay usuario logueado

        <Login onLogin={setUser} /> 
        // muestra el componente Login y le pasa la función para guardar el usuario

      ) : ( 
        // si SÍ hay usuario logueado

        <div className="main-app">

          <header className="header">
            <h1>StudyMatch</h1>

            <div className="user-info">
              <span>Bienvenido, {user.nombre}</span> 
              {/* muestra el nombre del usuario */}

              <button onClick={handleLogout} className="logout-btn">
                Cerrar Sesión
              </button> 
              {/* botón para cerrar sesión */}
            </div>

          </header>

          <main className="content">
            <Match user={user} /> 
            {/* componente de matching, recibe el usuario */}
          </main>

        </div>
      )}
    </div>
  );
}

export default App; // exporta el componente principal
