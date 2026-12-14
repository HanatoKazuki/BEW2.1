//Import the express module
// require is the old way of Import
const express = require("express");

const apiRoutes = require("./routes/api");
//Create an instance of express
const app = express();

// //This will allow your express app to accept incoming body as json
// app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// THIS WILL COME OUT IN EXAM
app.use(express.static("public"));
//Usefull if your express app only serve file

//Define a middleware function
app.use((req, res, next) => {
  console.log(`Middleware 1`);
  next();
});

app.use((req, res, next) => {
  console.log("Middleware 2");
  next();
});

//Application Level of MiddleWare
app.use((req, res, next) => {
  console.log("Time: ", Date.now());
  next();
}); // This middleware is application level, because it is written at the root app file

// Router level Middleware

//Request -> What comes in
//Response -> What goes out

//Error handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

app.get("/error", (req, res, next) => {
  const err = new Error("Oh no! Something went wrong!");
  next(err);
});

//Define a route
app.get("/", (req, res) => {
  res.send("Home Page Route");
});

app.post("/", (req, res) => {
  res.send(`Message Received: ${req.body.msg}`);
});

//Route Parameters
app.get("/users/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

app.use("/api", apiRoutes);

//Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
