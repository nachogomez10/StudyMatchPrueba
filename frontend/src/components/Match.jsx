import { useState, useEffect } from "react"; 
// hooks de React

import "../styles/Match.css"; 
// estilos del componente

function Match({ user }) { 
// recibe el usuario logueado desde App

  const [matches, setMatches] = useState([]); 
  // lista de compañeros encontrados

  const [loading, setLoading] = useState(false); 
  // estado de carga

  const [error, setError] = useState(""); 
  // mensaje de error


  // =======================
  // BUSCAR MATCHES
  // =======================
  const handleSearch = async () => {

    setLoading(true); 
    // activa loading

    setError(""); 
    // limpia errores

    try {

      const res = await fetch("http://localhost:3000/api/match", {
        method: "POST", 
        // request POST al backend

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({
          userId: user._id,       // id del usuario actual
          materias: user.materias, // materias del usuario
          anio: user.anio         // año del usuario
        })
      });

      const data = await res.json(); 
      // convierte respuesta a JSON

      setMatches(data); 
      // guarda los resultados

    } catch (err) {

      setError("Error al buscar compañeros"); 
      // error si falla la request

    } finally {

      setLoading(false); 
      // termina loading siempre

    }
  };


  // =======================
  // UI
  // =======================
  return (
    <div className="match-container">

      <h2>Buscar Compañeros de Estudio</h2>

      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Buscando..." : "Buscar Compañeros"}
      </button>
      {/* botón que ejecuta el matching */}

      {error && <div className="error-message">{error}</div>}
      {/* muestra error si hay */}


      <div className="matches-list">

        {matches.length === 0 ? (
          <p>No hay compañeros disponibles con tus mismas materias</p>
          // si no hay resultados

        ) : (
          matches.map(match => (
            <div key={match._id} className="match-card">

              <h3>{match.nombre}</h3> 
              {/* nombre del usuario */}

              <p><strong>Carrera:</strong> {match.carrera?.nombre}</p> 
              {/* carrera (con optional chaining por seguridad) */}

              <p><strong>Año:</strong> {match.anio}</p>

              <p><strong>Email:</strong> {match.email}</p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Match;
