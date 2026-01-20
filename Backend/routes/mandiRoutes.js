const express = require("express");
const router = express.Router();
const mandiController = require("../controllers/mandiController");

router.get("/seed", mandiController.seedMandiData);

router.get("/filters", mandiController.getFilterOptions);
router.get("/commodities", mandiController.getMandiCommodities);
router.get("/", mandiController.getMandiPrices);

module.exports = router;
