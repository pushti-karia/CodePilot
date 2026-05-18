const express = require("express");
const { explain } = require("../controllers/explainController");

const router = express.Router();

// POST /api/explain
router.post("/explain", explain);

module.exports = router;
