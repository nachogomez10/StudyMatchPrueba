const mongoose = require("mongoose"); 
// importa mongoose para trabajar con MongoDB

// definimos la estructura de una carrera
const careerSchema = new mongoose.Schema({

  nombre: {
    type: String,        // nombre de la carrera
    required: true,      // obligatorio
    unique: true         // no puede repetirse
  },

  anios: [{              // array de años (1°, 2°, 3°...)
    
    anio: Number,        // número de año

    materias: [{         // materias dentro de ese año

      nombre: String,    // nombre de la materia

      codigo: String     // código de la materia (ej: INFO101)

    }]

  }],

  createdAt: {
    type: Date,          // fecha de creación
    default: Date.now    // se guarda automáticamente
  }

});

// exportamos el modelo para usarlo en el backend
module.exports = mongoose.model("Career", careerSchema);