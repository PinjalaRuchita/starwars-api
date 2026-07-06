const Film = require("../models/Film");
const sendEmail = require("../utils/sendEmail");

const createFilm = async (req, res) => {
  try {
    const film = await Film.create(req.body);

        await sendEmail(
        process.env.ADMIN_EMAIL,
        "New Film Added",
        `
        <h2>New Film Added</h2>

        <p><b>Title:</b> ${film.title}</p>

        <p><b>Director:</b> ${film.director}</p>

        <p><b>Release Year:</b> ${film.releaseYear}</p>
        `
    );

    res.status(201).json({
      success: true,
      data: film,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getFilms = async (req, res) => {
    try {

        const search = req.query.search || "";
        const director = req.query.director || "";

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const query = {
            title: { $regex: search, $options: "i" }
        };

        if (director) {
            query.director = director;
        }

        const films = await Film.find(query)
            .skip((page - 1) * limit)
            .limit(limit);

        res.json(films);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getFilmById = async (req, res) => {
    try {
        const film = await Film.findById(req.params.id);

        if (!film) {
            return res.status(404).json({ message: "Film not found" });
        }

        res.json(film);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateFilm = async (req, res) => {
    try {
        const film = await Film.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!film) {
            return res.status(404).json({ message: "Film not found" });
        }

        res.json(film);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteFilm = async (req, res) => {
    try {
        const film = await Film.findByIdAndDelete(req.params.id);

        if (!film) {
            return res.status(404).json({ message: "Film not found" });
        }

        res.json({ message: "Film deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createFilm,
    getFilms,
    getFilmById,
    updateFilm,
    deleteFilm
};