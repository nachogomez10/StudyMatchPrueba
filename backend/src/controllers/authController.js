const User = require("../models/User"); 
// importa el modelo User (usuarios)

const Career = require("../models/Career"); 
// importa el modelo Career (aunque acá no lo usás directamente)


// =======================
// REGISTRO
// =======================
exports.register = async (req, res) => {
  try {

    const { email, password, nombre, carrera, anio, materias } = req.body;
    // obtiene los datos enviados desde el frontend


    // 🔍 Validar que el usuario no exista
    const userExists = await User.findOne({ email });
    // busca si ya hay un usuario con ese email

    if (userExists) {
      return res.status(400).json({ error: "El usuario ya existe" });
      // si existe, corta la ejecución y devuelve error
    }


    // 🆕 Crear nuevo usuario
    const user = new User({
      email,
      password, // ⚠️ en producción debería estar encriptada
      nombre,
      carrera,
      anio,
      materias
    });


    await user.save(); 
    // guarda el usuario en la base de datos


    // 🔒 No devolver contraseña
    user.password = undefined;

    res.status(201).json({ 
      message: "Usuario creado exitosamente", 
      user 
    });
    // devuelve el usuario creado

  } catch (error) {

    res.status(500).json({ 
      error: "Error al registrar usuario", 
      details: error.message 
    });
    // error del servidor

  }
};



// =======================
// LOGIN
// =======================
exports.login = async (req, res) => {
  try {

    const { email, password } = req.body;
    // obtiene email y contraseña del frontend


    // 🔍 Buscar usuario
    const user = await User.findOne({ email }).populate("carrera");
    // busca el usuario y trae los datos de la carrera

    if (!user) {
      return res.status(401).json({ error: "Email no encontrado" });
      // si no existe, error
    }


    // 🔐 Verificar contraseña
    if (user.password !== password) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
      // si no coincide, error
    }


    // 🔒 No devolver contraseña
    user.password = undefined;

    res.json({ 
      message: "Sesión iniciada", 
      user 
    });
    // login exitoso

  } catch (error) {

    res.status(500).json({ 
      error: "Error al iniciar sesión", 
      details: error.message 
    });
    // error del servidor

  }
};