const express = require("express");

const router = express.Router();

//Router-Level Middleware
const routeLevelMiddleware = (req, res, next) => {
  console.log(`Only /api/user route will see this console log message`);
  next();
};

// This router will only execute if you are accessing a route in this router.

router.get("/user", routeLevelMiddleware, (req, res) => {
  res.send("User page route");
});
router.get("/user/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

module.exports = router;
