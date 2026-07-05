const Vehicle = require("../models/Vehicle");

// Create
const createVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.create(req.body);
        res.status(201).json(vehicle);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All
const getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.json(vehicles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get By ID
const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle)
            return res.status(404).json({ message: "Vehicle not found" });

        res.json(vehicle);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update
const updateVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!vehicle)
            return res.status(404).json({ message: "Vehicle not found" });

        res.json(vehicle);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete
const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findByIdAndDelete(req.params.id);

        if (!vehicle)
            return res.status(404).json({ message: "Vehicle not found" });

        res.json({ message: "Vehicle deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createVehicle,
    getVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle
};