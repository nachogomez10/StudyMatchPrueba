const User = require("../models/User"); 
// importa el modelo User para consultar la base de datos


// =======================
// BUSCAR COMPAÑEROS
// =======================
exports.findMatches = async (req, res) => {

  try {

    const { userId, materias, anio } = req.body;
    // obtiene del frontend:
    // userId → id del usuario actual
    // materias → array de materias
    // anio → año del usuario


    // Buscar usuarios con coincidencias
    const matches = await User.find({

      _id: { $ne: userId }, 
      // $ne = "not equal"
      // excluye al usuario actual (no te mostrás a vos mismo)

      anio: anio, 
      // busca usuarios del mismo año

      materias: { $in: materias } 
      // $in = al menos una coincidencia
      // si comparte alguna materia → MATCH

    }).populate("carrera"); 
    // trae los datos completos de la carrera (no solo el ID)


    res.json(matches); 
    // devuelve los resultados al frontend


  } catch (error) {

    res.status(500).json({ 
      error: "Error en búsqueda de compañeros", 
      details: error.message 
    });
    // maneja errores del servidor

  }
};