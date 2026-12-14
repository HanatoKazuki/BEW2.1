/*
Steps
1. Write the import statements and create the express app
2. Use the router imported at root path ('/')
3. Declare the port as a variable -> 3000 or 3001
4. Start the app -> .listen (?)
*/
const express = require("express"); // import express package
const route = require("./routes/route"); // Import route from routejs
const app = express(); // Create express app
const port = 3000;

app.use("/", route);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
