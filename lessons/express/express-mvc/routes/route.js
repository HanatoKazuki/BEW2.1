const express = require("express"); // Import the express package
const router = express.Router(); // Create an router
const controller = require("../controllers/controller"); // Import the controller file from controllers folder

router.get("/", controller.homePage);
router.get("/about", controller.aboutPage);

module.exports = router;
