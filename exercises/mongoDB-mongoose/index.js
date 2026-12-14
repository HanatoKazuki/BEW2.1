const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect("mongodb://localhost:27017/mongoose-blog")
  .then(() => console.log("Mongoose is online"))
  .catch((err) => console.log(err));

const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    author: "John Doe",
    slug: "awesome-post",
    published: true,
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });

  await article.save();
};
saveNewBlog();

const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};

// getAllBlogs();

const firstArticle = async () => {
  const firstArticle = await Blog.findOne({});
  console.log(firstArticle);
};
// firstArticle();

const getOneBlogById = async () => {
  const article = await Blog.findById("6b1a16467bd6b3fbd17db31b");
  console.log(article);
};

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a463de7fc69abdd8269b8");
  article.title = "Updated Title";
  await article.save();
  console.log(article);
};

updateBlogById();

// getOneBlogById();

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a16467bd6b3fbd17db31b");
  console.log(article);
};
// deleteBlog();

const deleteManyBlog = async () => {
  const article = await Blog.deleteMany({ title: "Updated Title" });
  console.log(article);
};
// deleteManyBlog();

const createErrorBlog = async () => {
  const errorBlog = new Blog({
    slug: "This-is-A-New-Post",
    author: "Morgan Freeman",
  });
  await errorBlog.save();
  console.log(errorBlog);
};

// createErrorBlog();
