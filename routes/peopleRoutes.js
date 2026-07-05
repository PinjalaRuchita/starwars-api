const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    createPeople,
    getPeople,
    getPeopleById,
    updatePeople,
    deletePeople
} = require("../controllers/peopleController");

router.get("/", getPeople);
router.get("/:id", getPeopleById);

router.post("/", auth, createPeople);
router.put("/:id", auth, updatePeople);
router.delete("/:id", auth, deletePeople);

module.exports = router;