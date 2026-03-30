const express = require("express");
const app = express();

const postRoutes = require("./src/routes/posts");

app.use(express.json());

app.use("/api/v1/posts", postRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});