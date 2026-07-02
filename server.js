require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(console.error);

app.use("/api/restaurants", require("./routes/restaurants"));
app.use("/api/neighborhoods", require("./routes/neighborhoods"));

app.listen(process.env.PORT || 5000);