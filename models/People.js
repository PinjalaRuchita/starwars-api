const mongoose = require("mongoose");

const peopleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    birthYear: {
        type: String,
        required: true
    },
    homeWorld: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("People", peopleSchema);