const express = require("express"); 
// importa express

const router = express.Router(); 
// crea un "router" → sirve para definir rutas separadas del server principal

const authController = require("../controllers/authController"); 
// importa el controlador donde está la lógica (register y login)


// =======================
// RUTA DE REGISTRO
// =======================
router.post("/register", authController.register); 
// cuando alguien hace POST a /register → ejecuta authController.register


// =======================
// RUTA DE LOGIN
// =======================
router.post("/login", authController.login); 
// cuando alguien hace POST a /login → ejecuta authController.login


// exportamos el router para usarlo en server.js
module.exports = router;