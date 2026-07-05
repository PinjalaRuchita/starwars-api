const Location = require("../models/Location");

// Create
const createLocation = async (req, res) => {
    try {
        const location = await Location.create(req.body);
        res.status(201).json(location);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All
const getLocations = async (req, res) => {
    try {
        const locations = await Location.find();
        res.json(locations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get By ID
const getLocationById = async (req, res) => {
    try {
        const location = await Location.findById(req.params.id);

        if (!location)
            return res.status(404).json({ message: "Location not found" });

        res.json(location);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update
const updateLocation = async (req, res) => {
    try {
        const location = await Location.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!location)
            return res.status(404).json({ message: "Location not found" });

        res.json(location);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete
const deleteLocation = async (req, res) => {
    try {
        const location = await Location.findByIdAndDelete(req.params.id);

        if (!location)
            return res.status(404).json({ message: "Location not found" });

        res.json({ message: "Location deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createLocation,
    getLocations,
    getLocationById,
    updateLocation,
    deleteLocation
};