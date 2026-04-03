import { useState, useEffect } from "react"; 
// hooks para manejar estado y efectos

import "../styles/Login.css"; 
// estilos del componente

function Login({ onLogin }) { 
// recibe una función del componente App para guardar el usuario

  const [isRegistering, setIsRegistering] = useState(false); 
  // cambia entre login y registro

  const [careers, setCareers] = useState([]); 
  // lista de carreras

  const [years, setYears] = useState([]); 
  // años según carrera

  const [subjects, setSubjects] = useState([]); 
  // materias según año

  const [loading, setLoading] = useState(true); 
  // estado de carga

  const [error, setError] = useState(""); 
  // mensajes de error


  const [form, setForm] = useState({
    email: "",
    password: "",
    nombre: "",
    carrera: "",
    anio: "",
    materias: []
  }); 
  // estado del formulario


  // =======================
  // CARGAR CARRERAS
  // =======================
  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/careers"); 
        // pide las carreras al backend

        const data = await res.json(); 
        // convierte a JSON

        setCareers(data); 
        // guarda en estado

        setLoading(false); 
        // termina carga

      } catch (err) {
        setError("Error al cargar carreras");
        setLoading(false);
      }
    };

    fetchCareers(); 
    // ejecuta al montar el componente

  }, []);


  // =======================
  // ACTUALIZAR AÑOS
  // =======================
  useEffect(() => {
    if (form.carrera) {

      const selectedCareer = careers.find(c => c._id === form.carrera); 
      // busca la carrera seleccionada

      if (selectedCareer) {
        setYears(selectedCareer.anios || []); 
        // carga los años

        setSubjects([]); 
        // limpia materias
      }
    }
  }, [form.carrera, careers]);


  // =======================
  // ACTUALIZAR MATERIAS
  // =======================
  useEffect(() => {
    if (form.anio) {

      const selectedYear = years.find(y => y.anio === parseInt(form.anio)); 
      // busca el año seleccionado

      if (selectedYear) {
        setSubjects(selectedYear.materias || []); 
        // carga materias
      }
    }
  }, [form.anio, years]);


  // =======================
  // MANEJAR INPUTS
  // =======================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value }); 
    // actualiza el campo modificado
  };


  // =======================
  // SELECCIONAR MATERIAS
  // =======================
  const handleSubjectToggle = (subjectId) => {

    if (form.materias.includes(subjectId)) {
      // si ya está seleccionada

      setForm({ 
        ...form, 
        materias: form.materias.filter(id => id !== subjectId) 
      }); 
      // la elimina

    } else {
      // si no está

      setForm({ 
        ...form, 
        materias: [...form.materias, subjectId] 
      }); 
      // la agrega
    }
  };


  // =======================
  // ENVIAR FORMULARIO
  // =======================
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    // evita recargar la página

    setError("");

    try {

      const endpoint = isRegistering 
        ? "/api/auth/register" 
        : "/api/auth/login";
      // decide si es login o registro

      const payload = isRegistering
        ? {
            email: form.email,
            password: form.password,
            nombre: form.nombre,
            carrera: form.carrera,
            anio: parseInt(form.anio),
            materias: form.materias
          }
        : {
            email: form.email,
            password: form.password
          };
      // arma los datos a enviar


      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      // envía la request al backend


      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Error en la solicitud");
        return;
      }


      localStorage.setItem("user", JSON.stringify(data.user)); 
      // guarda usuario en el navegador

      onLogin(data.user); 
      // actualiza el estado en App

    } catch (err) {
      setError("Error de conexión con el servidor");
    }
  };


  // =======================
  // LOADING
  // =======================
  if (loading) {
    return <div className="login-container"><div className="loading">Cargando...</div></div>;
  }


  // =======================
  // UI
  // =======================
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>StudyMatch</h1>
        <h2>{isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            required
          />

          {/* CAMPOS SOLO PARA REGISTRO */}
          {isRegistering && (
            <>

              {/* NOMBRE */}
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={form.nombre}
                onChange={handleChange}
                required
              />

              {/* CARRERA */}
              <select name="carrera" value={form.carrera} onChange={handleChange} required>
                <option value="">Selecciona una carrera</option>
                {careers.map(career => (
                  <option key={career._id} value={career._id}>
                    {career.nombre}
                  </option>
                ))}
              </select>

              {/* AÑO */}
              {form.carrera && (
                <select name="anio" value={form.anio} onChange={handleChange} required>
                  <option value="">Selecciona el año</option>
                  {years.map(year => (
                    <option key={year.anio} value={year.anio}>
                      Año {year.anio}
                    </option>
                  ))}
                </select>
              )}

              {/* MATERIAS */}
              {form.anio && subjects.length > 0 && (
                <div className="subjects-list">
                  <label>Selecciona tus materias:</label>

                  {subjects.map(subject => (
                    <div key={subject.nombre} className="subject-item">

                      <input
                        type="checkbox"
                        checked={form.materias.includes(subject.nombre)}
                        onChange={() => handleSubjectToggle(subject.nombre)}
                      />

                      <label>{subject.nombre}</label>
                    </div>
                  ))}

                </div>
              )}
            </>
          )}

          <button type="submit">
            {isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}
          </button>
        </form>

        {/* CAMBIAR ENTRE LOGIN Y REGISTER */}
        <div className="toggle-auth">
          <p>
            {isRegistering ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}

            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering); 
                setError(""); 
                // limpia errores

                setForm({
                  email: "",
                  password: "",
                  nombre: "",
                  carrera: "",
                  anio: "",
                  materias: []
                }); 
                // resetea formulario
              }}
            >
              {isRegistering ? "Inicia sesión" : "Regístrate aquí"}
            </button>

          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
