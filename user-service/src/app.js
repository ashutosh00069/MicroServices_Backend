const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    service: "User Service",
  });
});

app.use("/users", require("./routes/user.routes"));

module.exports = app;
