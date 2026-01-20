const express = require("express");
const router = express.Router();
const { getAllCommodities } = require("../controllers/commodityController");

router.get("/", getAllCommodities);

module.exports = router;
