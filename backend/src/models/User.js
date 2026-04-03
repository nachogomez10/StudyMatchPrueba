const mongoose = require("mongoose"); 
// importa mongoose para trabajar con MongoDB

// definimos la estructura del usuario
const userSchema = new mongoose.Schema({

  email: {
    type: String,        // tipo texto
    required: true,      // obligatorio
    unique: true,        // no puede repetirse (evita usuarios duplicados)
    lowercase: true      // guarda el email en minúsculas automáticamente
  },

  password: {
    type: String,        // contraseña
    required: true       // obligatoria
  },

  nombre: {
    type: String,        // nombre del usuario
    required: true       // obligatorio
  },

  carrera: {
    type: mongoose.Schema.Types.ObjectId, 
    // guarda una referencia (ID) a otra colección

    ref: "Career", 
    // indica que se relaciona con el modelo Career

    required: true
  },

  anio: {
    type: Number,        // año que cursa (1, 2, 3...)
    required: true
  },

  materias: [String], 
  // array de materias (ej: ["matematica", "fisica"])

  createdAt: {
    type: Date,          // fecha de creación
    default: Date.now    // se guarda automáticamente al crear el usuario
  }

});

// exportamos el modelo para usarlo en el backend
module.exports = mongoose.model("User", userSchema);
