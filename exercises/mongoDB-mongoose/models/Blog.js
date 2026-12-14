// Long Way
// const mongoose = require("mongoose");
// const { Schema, model } = mongoose;

// Short Way
const { Schema, model } = require("mongoose");

// const blogSchema = new Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }],
// });

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    // Slug is the text after the / in the URL
    // Example: https://myreceipe/tomyam-chicken
    // The slug in the URL above is tomyam-chicken
    type: String,
    required: true,
    lowercase: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
  author: {
    type: String,
    required: true,
  },
  content: String, // You can still just specific data type if you do not plan to us more advanced validation
  tags: [String],
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true, // Immutable means this value cannot be change/updated
  },
  updatedAt: Date,
  comments: [
    {
      user: String,
      content: String,
      votes: Number,
    },
  ],
});

blogSchema.pre("save", async function () {
  this.updatedAt = Date.now();
}); // When you do an action call "save" it will auto add current time stamp

//Schema is just a ruleset.
//The one that is actually interacts with the database is actually model
const Blog = model("blog", blogSchema);
module.exports = Blog;

// ==============================================================================================================

// Another way see these kind of codes, sometimes people writes their codes like this. However it's the same thing
// const mongoose = require("mongoose");
// const blogSchema = new mongoose.Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }],
// });

// const Blog = mongoose.model("Blog", blogSchema);
// module.exports = Blog;
