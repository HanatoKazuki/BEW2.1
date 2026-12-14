let products = [
  { id: 101, name: "Wireless Mouse", price: 79.9, stock: 25 },

  { id: 102, name: "Mechanical Keyboard", price: 199.0, stock: 10 },

  { id: 103, name: "USB-C Hub", price: 59.5, stock: 0 },
];

exports.getAllProducts = (req, res) => {
  res.json(products);
};
exports.getProductById = (req, res) => {
  const productId = req.params.id;
  const product = products.find((p) => p.id === Number(productId));
  res.json(product);
};
exports.addNewProduct = (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.json(newProduct);
};
// Update product by ID
exports.updateProduct = (req, res) => {
  const productId = req.params.id; // Coming from your request url -> /:id
  const product = products.find((p) => p.id == productId); // Find the product that matches the ID and assigns that product to a new variable
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  } // If no such product, return 404
  const { name, price, stock } = req.body; // Destructuring what is inside the body
  // If you are confused, reference BEW 2.2 -> modern_javascript -> destructuring.js

  // Replacing the values of whatever exists in the body
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;

  res.json(product);
};
exports.deleteProduct = (req, res) => {
  const productId = req.params.id;
  const index = products.findIndex((p) => p.id == Number(productId));
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  const deletedProduct = products.splice(index, 1); // .splice modifies the existing array, by replacing whatever is at the specified index
  //In this case, instead of replacing, it is remkving 1 item starting from the index specified,
  //You get the index from line 36
  //After you splice and delete it, use [0] to retain it, and pass it back as a new variable, see this at the start of line
  // 40 -> "const deletedProduct"
  res.json({
    message: "Product Deleted",
    deletedProduct: deletedProduct,
    newProduct: products,
  }); // Outputs 3 items -> the message, the deleted product that was retain as a variable in line 40 , and also the new array
  // of produts after deletion
};
