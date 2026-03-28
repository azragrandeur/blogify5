const express = require("express");
const { getAllPosts, getPostById } = require("../controllers/posts.controller");

const router = express.Router();

router.get("/", getAllPosts);
router.get("/:postId", getPostById);

router.post("/", (req, res) => {
  res.status(201).json({
    message: "Post created successfully",
  });
});

module.exports = router;