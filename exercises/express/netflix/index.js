const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 3000;
const showRoutes = require("./routes/shows_routes");

app.use("/shows", showRoutes);

mongoose
  .connect("mongodb://localhost:27017/netflix")
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));
