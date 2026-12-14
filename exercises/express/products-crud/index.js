const express = require("express");
const product_routes = require("./router/product_routes");
const app = express();
const port = 3000;
app.use("/products", product_routes());
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
