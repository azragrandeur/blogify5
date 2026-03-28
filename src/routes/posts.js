const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Posts fetched successfully",
  });
});

router.post("/", (req, res) => {
  res.status(201).json({
    message: "Post created successfully",
  });
});

module.exports = router;