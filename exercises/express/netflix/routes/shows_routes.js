const express = require("express");
const showController = require("../controller/shows_controller");
const router = express.Router();

router.use(express.json());
router.post("/", showController.addNewShow);
router.put("/:id", showController.updateShow);
module.exports = router;
