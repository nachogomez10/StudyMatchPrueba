const Career = require("../models/Career"); 
// importa el modelo Career (para acceder a la colección de carreras)


// =======================
// OBTENER TODAS LAS CARRERAS
// =======================
exports.getAllCareers = async (req, res) => {
  try {

    const careers = await Career.find(); 
    // trae TODAS las carreras de la base de datos

    res.json(careers); 
    // las envía al frontend en formato JSON

  } catch (error) {

    res.status(500).json({ 
      error: "Error al obtener carreras", 
      details: error.message 
    });
    // maneja error si falla la consulta

  }
};


// =======================
// OBTENER UNA CARRERA POR ID
// =======================
exports.getCareerById = async (req, res) => {
  try {

    const career = await Career.findById(req.params.id); 
    // busca una carrera por su ID (viene en la URL)

    if (!career) {
      return res.status(404).json({ error: "Carrera no encontrada" });
      // si no existe, devuelve error 404
    }

    res.json(career); 
    // devuelve la carrera encontrada

  } catch (error) {

    res.status(500).json({ 
      error: "Error al obtener carrera", 
      details: error.message 
    });
    // error del servidor

  }
};


// =======================
// CREAR CARRERA
// =======================
exports.createCareer = async (req, res) => {
  try {

    const { nombre, anios } = req.body; 
    // obtiene datos enviados desde el frontend

    const career = new Career({
      nombre, // nombre de la carrera
      anios   // años con materias
    });

    await career.save(); 
    // guarda la nueva carrera en MongoDB

    res.status(201).json({ 
      message: "Carrera creada", 
      career 
    });
    // devuelve mensaje + datos creados

  } catch (error) {

    res.status(500).json({ 
      error: "Error al crear carrera", 
      details: error.message 
    });
    // manejo de error

  }
};