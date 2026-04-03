const express = require("express"); 
// importa express

const router = express.Router(); 
// crea un router para manejar rutas

const careerController = require("../controllers/careerController"); 
// importa el controller donde está la lógica de carreras


// =======================
// OBTENER TODAS LAS CARRERAS
// =======================
router.get("/", careerController.getAllCareers); 
// GET / → devuelve todas las carreras


// =======================
// OBTENER CARRERA POR ID
// =======================
router.get("/:id", careerController.getCareerById); 
// GET /:id → devuelve una carrera específica según el ID


// =======================
// CREAR CARRERA
// =======================
router.post("/", careerController.createCareer); 
// POST / → crea una nueva carrera (uso más administrativo)


// exportamos el router
module.exports = router;