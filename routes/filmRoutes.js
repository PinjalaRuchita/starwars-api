const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    createFilm,
    getFilms,
    getFilmById,
    updateFilm,
    deleteFilm
} = require("../controllers/filmController");

router.get("/", getFilms);
router.get("/:id", getFilmById);

router.post("/", auth, createFilm);
router.put("/:id", auth, updateFilm);
router.delete("/:id", auth, deleteFilm);

module.exports = router;