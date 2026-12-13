const express = require("express");
const router = express.Router();

const  protect  = require("../middleware/authMiddleware");
const {
    setBudget,
    getBudget
} = require("../controllers/budgetController");

router.use(protect);

router.post("/", setBudget);

router.get("/", getBudget);

module.exports = router;