const Show = require("../models/Show");
exports.addNewShow = (req, res) => {
  const newShow = new Show(req.body);
  newShow.save();
  res.json(newShow);
};

exports.updateShow = async (req, res) => {
  const showId = req.params.id;
  const show = await Show.findById(showId);
  const { title, creator, premiere_year, end_year, seasons, genre, rating } =
    req.body;

  if (title !== undefined) show.title = title;
  if (creator !== undefined) show.creator = creator;
  if (premiere_year !== undefined) show.premiere_year = premiere_year;
  if (end_year !== undefined) show.end_year = end_year;
  if (seasons !== undefined) show.seasons = seasons;
  if (genre !== undefined) show.genre = genre;
  if (rating !== undefined) show.rating = rating;

  await show.save();
  res.json(show);
};

exports.deleteShow = (req, res) => {
  const ShowId = req.params.id; //Coming from your request url -> /:id
  const index = products.findIndex((p) => p.id == Number(productId)); //Get index of the product you are trying to find
  if (index === -1) {
    return res.status(404).json({ message: "Show Not Found" });
  } //If tjere is no such product , return 404
  const deletedShow = products.splice(index, 1); //.splice modifies the existing array  , by replacing whatever is at the specified index
  //In this case , instead of replacing , it is removing 1 item startinf from the index specifired.
  //you get the index from 36
};
