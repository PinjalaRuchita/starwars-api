const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    createLocation,
    getLocations,
    getLocationById,
    updateLocation,
    deleteLocation
} = require("../controllers/locationController");

router.get("/", getLocations);
router.get("/:id", getLocationById);

router.post("/", auth, createLocation);
router.put("/:id", auth, updateLocation);
router.delete("/:id", auth, deleteLocation);

module.exports = router;