exports.homePage = function (req, res) {
  res.send("Welcome to the Home Page");
};
exports.aboutPage = function (req, res) {
  res.send("Welcome to the About Page");
};

// Arrow Function
// exports.aboutPage = (req, res) => {
// res.send("Welcome to the about page")
// };

// Terminologies
// Exports -> exports the singular function
// exports.functionName -> functionName serves as the name of the function
