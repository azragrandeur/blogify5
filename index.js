const express = require("express");
const app = express();

const apiRoutes = require("./src/routes");

app.use(express.json());

app.use("/api/v1", apiRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});