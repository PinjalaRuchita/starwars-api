const People = require("../models/People");

// Create
const createPeople = async (req, res) => {
    try {
        const people = await People.create(req.body);
        res.status(201).json(people);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All
const getPeople = async (req, res) => {
    try {

        const search = req.query.search || "";
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const query = {
            name: { $regex: search, $options: "i" }
        };

        const people = await People.find(query)
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json(people);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}; 

// Get By ID
const getPeopleById = async (req, res) => {
    try {
        const people = await People.findById(req.params.id);

        if (!people)
            return res.status(404).json({ message: "Person not found" });

        res.json(people);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update
const updatePeople = async (req, res) => {
    try {
        const people = await People.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!people)
            return res.status(404).json({ message: "Person not found" });

        res.json(people);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete
const deletePeople = async (req, res) => {
    try {
        const people = await People.findByIdAndDelete(req.params.id);

        if (!people)
            return res.status(404).json({ message: "Person not found" });

        res.json({ message: "Person deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPeople,
    getPeople,
    getPeopleById,
    updatePeople,
    deletePeople
};