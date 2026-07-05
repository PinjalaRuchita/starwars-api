const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    createSpecies,
    getSpecies,
    getSpeciesById,
    updateSpecies,
    deleteSpecies
} = require("../controllers/speciesController");

router.get("/", getSpecies);
router.get("/:id", getSpeciesById);

router.post("/", auth, createSpecies);
router.put("/:id", auth, updateSpecies);
router.delete("/:id", auth, deleteSpecies);

module.exports = router;