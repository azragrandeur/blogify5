const express = require("express");
const postsRouter = require("./src/routes/posts");

const app = express();

app.use("/api/v1/posts", postsRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});