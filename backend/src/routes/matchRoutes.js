const express = require("express"); 
// importa express

const router = express.Router(); 
// crea un router para definir rutas

const matchController = require("../controllers/matchController"); 
// importa el controller donde está la lógica de matching


// =======================
// BUSCAR MATCHES
// =======================
router.post("/", matchController.findMatches); 
// cuando el frontend hace POST /
// ejecuta la función findMatches del controller


// exportamos el router
module.exports = router;