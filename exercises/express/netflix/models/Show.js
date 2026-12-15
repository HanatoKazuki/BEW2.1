const { Schema, model } = require("mongoose");
const ShowSchema = new Schema({
  title: {
    type: String,
    require: true,
  },
  creator: {
    type: String,
    require: true,
  },
  premiere_year: {
    type: String,
    require: true,
  },
  end_year: Number,
  seasons: {
    type: Number,
    require: true,
  },
  genre: {
    type: String,
    require: true,
  },
  rating: {
    type: Number,
    require: true,
    min: 1,
    max: 10,
  },
});

const Show = model("Show", ShowSchema);
module.exports = Show;
