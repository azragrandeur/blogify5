const express = require("express");
const { getAllPosts } = require("../controllers/posts.controller");

const router = express.Router();

router.get("/", getAllPosts);

router.post("/", (req, res) => {
  res.status(201).json({
    message: "Post created successfully",
  });
});

module.exports = router;