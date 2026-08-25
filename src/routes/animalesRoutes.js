const { Router } = require("express");
const { obtenerAnimal, obtenerAnimalPorId, crearAnimal, actualizarAnimal, eliminarAnimal } = require("../controllers/animalesControllers");

const router = Router();

router.get("/animales", obtenerAnimal);
router.get("/animales/:id", obtenerAnimalPorId)
router.post("/animales", crearAnimal);
router.put("/animales/:id", actualizarAnimal);
router.delete("/animales/:id", eliminarAnimal);

module.exports = router;
