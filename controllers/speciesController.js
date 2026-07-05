const Species = require("../models/Species");

// Create
const createSpecies = async (req, res) => {
    try {
        const species = await Species.create(req.body);
        res.status(201).json(species);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All
const getSpecies = async (req, res) => {
    try {
        const species = await Species.find();
        res.json(species);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get By ID
const getSpeciesById = async (req, res) => {
    try {
        const species = await Species.findById(req.params.id);

        if (!species)
            return res.status(404).json({ message: "Species not found" });

        res.json(species);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update
const updateSpecies = async (req, res) => {
    try {
        const species = await Species.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!species)
            return res.status(404).json({ message: "Species not found" });

        res.json(species);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete
const deleteSpecies = async (req, res) => {
    try {
        const species = await Species.findByIdAndDelete(req.params.id);

        if (!species)
            return res.status(404).json({ message: "Species not found" });

        res.json({ message: "Species deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createSpecies,
    getSpecies,
    getSpeciesById,
    updateSpecies,
    deleteSpecies
};