const mongoose = require("mongoose");

const speciesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    classification: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
    },
    averageLifespan: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Species", speciesSchema);