import asyncHandler from "../middlewares/asyncHandler.js";
import Product from "../models/productModel.js";

const addProduct = asyncHandler(async (req, res) => {
  const {
    name,
    image,
    brand,
    quantity,
    category,
    description,
    price,
    countInStock,
  } = req.body; // ← JSON

  // Validation
  if (!name) return res.status(400).json({ message: "Name is required" });
  if (!brand) return res.status(400).json({ message: "Brand is required" });
  if (!description) return res.status(400).json({ message: "Description is required" });
  if (price === undefined || price === null) return res.status(400).json({ message: "Price is required" });
  if (!category) return res.status(400).json({ message: "Category is required" });
  if (quantity === undefined || quantity === null) return res.status(400).json({ message: "Quantity is required" });
  if (!image) return res.status(400).json({ message: "Image is required" });
  if (countInStock === undefined || countInStock === null) return res.status(400).json({ message: "countInStock is required" });

  const product = new Product({
    name,
    image, // "/uploads/xxxx.jpg"
    brand,
    quantity: Number(quantity),
    category, // ObjectId string
    description,
    price: Number(price),
    countInStock: Number(countInStock),
  });

  const saved = await product.save();
  res.status(201).json(saved);
});

const updateProductDetails = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    quantity,
    brand,
    image,
    countInStock,
  } = req.body;

  const update = {
    ...(name !== undefined && { name }),
    ...(description !== undefined && { description }),
    ...(price !== undefined && { price: Number(price) }),
    ...(category !== undefined && { category }),
    ...(quantity !== undefined && { quantity: Number(quantity) }),
    ...(brand !== undefined && { brand }),
    ...(image !== undefined && { image }),
    ...(countInStock !== undefined && { countInStock: Number(countInStock) }),
  };

  const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product);
});

const removeProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

const fetchProducts = asyncHandler(async (req, res) => {
  const pageSize = 6;
  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } }
    : {};
  const count = await Product.countDocuments({ ...keyword });
  const products = await Product.find({ ...keyword }).limit(pageSize);

  res.json({
    products,
    page: 1,
    pages: Math.ceil(count / pageSize),
    hasMore: false,
  });
});

const fetchProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) return res.json(product);
  res.status(404).json({ error: "Product not found" });
});

const fetchAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({})
    .populate("category")
    .limit(12)
    .sort({ createdAt: -1 });
  res.json(products);
});

const addProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const already = product.reviews.find((r) => r.user.toString() === req.user._id.toString());
  if (already) return res.status(400).json({ message: "Product already reviewed" });

  const review = {
    name: req.user.username,
    rating: Number(rating),
    comment,
    user: req.user._id,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((acc, item) => item.rating + acc, 0) /
    product.reviews.length;

  await product.save();
  res.status(201).json({ message: "Review added" });
});

const fetchTopProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(4);
  res.json(products);
});

const fetchNewProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ _id: -1 }).limit(5);
  res.json(products);
});

const filterProducts = asyncHandler(async (req, res) => {
  const { checked = [], radio = [] } = req.body;
  const args = {};
  if (checked.length > 0) args.category = checked;
  if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };
  const products = await Product.find(args);
  res.json(products);
});

export {
  addProduct,
  updateProductDetails,
  removeProduct,
  fetchProducts,
  fetchProductById,
  fetchAllProducts,
  addProductReview,
  fetchTopProducts,
  fetchNewProducts,
  filterProducts,
};




// import asyncHandler from "../middlewares/asyncHandler.js";
// import Product from "../models/productModel.js";

// const addProduct = asyncHandler(async (req, res) => {
//   try {
//     const {
//       name,
//       image,
//       brand,
//       quantity,
//       category,
//       description,
//       price,
//       countInStock,
//     } = req.body; // ✅ use body, not fields

//     // Validation
//     if (!name) return res.status(400).json({ message: "Name is required" });
//     if (!brand) return res.status(400).json({ message: "Brand is required" });
//     if (!description)
//       return res.status(400).json({ message: "Description is required" });
//     if (price === undefined || price === null)
//       return res.status(400).json({ message: "Price is required" });
//     if (!category)
//       return res.status(400).json({ message: "Category is required" });
//     if (quantity === undefined || quantity === null)
//       return res.status(400).json({ message: "Quantity is required" });
//     if (!image)
//       return res.status(400).json({ message: "Image is required" });
//     if (countInStock === undefined || countInStock === null)
//       return res.status(400).json({ message: "countInStock is required" });

//     const product = new Product({
//       name,
//       image,
//       brand,
//       quantity: Number(quantity),
//       category, // ObjectId string
//       description,
//       price: Number(price),
//       countInStock: Number(countInStock),
//     });

//     const saved = await product.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ message: error.message || "Create failed" });
//   }
// });

// const updateProductDetails = asyncHandler(async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       price,
//       category,
//       quantity,
//       brand,
//       image,
//       countInStock,
//     } = req.body; // ✅ use body

//     const update = {
//       ...(name !== undefined && { name }),
//       ...(description !== undefined && { description }),
//       ...(price !== undefined && { price: Number(price) }),
//       ...(category !== undefined && { category }),
//       ...(quantity !== undefined && { quantity: Number(quantity) }),
//       ...(brand !== undefined && { brand }),
//       ...(image !== undefined && { image }),
//       ...(countInStock !== undefined && { countInStock: Number(countInStock) }),
//     };

//     const product = await Product.findByIdAndUpdate(req.params.id, update, {
//       new: true,
//     });

//     if (!product) return res.status(404).json({ message: "Product not found" });

//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ message: error.message || "Update failed" });
//   }
// });

// const removeProduct = asyncHandler(async (req, res) => {
//   try {
//     const product = await Product.findByIdAndDelete(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// const fetchProducts = asyncHandler(async (req, res) => {
//   try {
//     const pageSize = 6;

//     const keyword = req.query.keyword
//       ? { name: { $regex: req.query.keyword, $options: "i" } }
//       : {};

//     const count = await Product.countDocuments({ ...keyword });
//     const products = await Product.find({ ...keyword }).limit(pageSize);

//     res.json({
//       products,
//       page: 1,
//       pages: Math.ceil(count / pageSize),
//       hasMore: false,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// const fetchProductById = asyncHandler(async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) return res.json(product);
//     res.status(404).json({ error: "Product not found" });
//   } catch (error) {
//     console.error(error);
//     res.status(404).json({ error: "Product not found" });
//   }
// });

// const fetchAllProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find({})
//       .populate("category")
//       .limit(12)
//       .sort({ createdAt: -1 });
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// const addProductReview = asyncHandler(async (req, res) => {
//   try {
//     const { rating, comment } = req.body;
//     const product = await Product.findById(req.params.id);

//     if (!product) return res.status(404).json({ message: "Product not found" });

//     const alreadyReviewed = product.reviews.find(
//       (r) => r.user.toString() === req.user._id.toString()
//     );
//     if (alreadyReviewed)
//       return res.status(400).json({ message: "Product already reviewed" });

//     const review = {
//       name: req.user.username,
//       rating: Number(rating),
//       comment,
//       user: req.user._id,
//     };

//     product.reviews.push(review);
//     product.numReviews = product.reviews.length;
//     product.rating =
//       product.reviews.reduce((acc, item) => item.rating + acc, 0) /
//       product.reviews.length;

//     await product.save();
//     res.status(201).json({ message: "Review added" });
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ message: error.message || "Review failed" });
//   }
// });

// const fetchTopProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find({}).sort({ rating: -1 }).limit(4);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ message: error.message || "Fetch failed" });
//   }
// });

// const fetchNewProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find().sort({ _id: -1 }).limit(5);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json({ message: error.message || "Fetch failed" });
//   }
// });

// const filterProducts = asyncHandler(async (req, res) => {
//   try {
//     const { checked = [], radio = [] } = req.body;
//     const args = {};
//     if (checked.length > 0) args.category = checked;
//     if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };

//     const products = await Product.find(args);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// export {
//   addProduct,
//   updateProductDetails,
//   removeProduct,
//   fetchProducts,
//   fetchProductById,
//   fetchAllProducts,
//   addProductReview,
//   fetchTopProducts,
//   fetchNewProducts,
//   filterProducts,
// };




// import asyncHandler from "../middlewares/asyncHandler.js";
// import Product from "../models/productModel.js";

// const addProduct = asyncHandler(async (req, res) => {
//   try {
//     const { name, description, price, category, quantity, brand } = req.fields;

//     // Validation
//     switch (true) {
//       case !name:
//         return res.json({ error: "Name is required" });
//       case !brand:
//         return res.json({ error: "Brand is required" });
//       case !description:
//         return res.json({ error: "Description is required" });
//       case !price:
//         return res.json({ error: "Price is required" });
//       case !category:
//         return res.json({ error: "Category is required" });
//       case !quantity:
//         return res.json({ error: "Quantity is required" });
//     }

//     const product = new Product({ ...req.fields });
//     await product.save();
//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json(error.message);
//   }
// });

// const updateProductDetails = asyncHandler(async (req, res) => {
//   try {
//     const { name, description, price, category, quantity, brand } = req.fields;

//     // Validation
//     switch (true) {
//       case !name:
//         return res.json({ error: "Name is required" });
//       case !brand:
//         return res.json({ error: "Brand is required" });
//       case !description:
//         return res.json({ error: "Description is required" });
//       case !price:
//         return res.json({ error: "Price is required" });
//       case !category:
//         return res.json({ error: "Category is required" });
//       case !quantity:
//         return res.json({ error: "Quantity is required" });
//     }

//     const product = await Product.findByIdAndUpdate(
//       req.params.id,
//       { ...req.fields },
//       { new: true }
//     );

//     await product.save();

//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json(error.message);
//   }
// });

// const removeProduct = asyncHandler(async (req, res) => {
//   try {
//     const product = await Product.findByIdAndDelete(req.params.id);
//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// const fetchProducts = asyncHandler(async (req, res) => {
//   try {
//     const pageSize = 6;

//     const keyword = req.query.keyword
//       ? {
//           name: {
//             $regex: req.query.keyword,
//             $options: "i",
//           },
//         }
//       : {};

//     const count = await Product.countDocuments({ ...keyword });
//     const products = await Product.find({ ...keyword }).limit(pageSize);

//     res.json({
//       products,
//       page: 1,
//       pages: Math.ceil(count / pageSize),
//       hasMore: false,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// const fetchProductById = asyncHandler(async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       return res.json(product);
//     } else {
//       res.status(404);
//       throw new Error("Product not found");
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(404).json({ error: "Product not found" });
//   }
// });

// const fetchAllProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find({})
//       .populate("category")
//       .limit(12)
//       .sort({ createAt: -1 });

//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// const addProductReview = asyncHandler(async (req, res) => {
//   try {
//     const { rating, comment } = req.body;
//     const product = await Product.findById(req.params.id);

//     if (product) {
//       const alreadyReviewed = product.reviews.find(
//         (r) => r.user.toString() === req.user._id.toString()
//       );

//       if (alreadyReviewed) {
//         res.status(400);
//         throw new Error("Product already reviewed");
//       }

//       const review = {
//         name: req.user.username,
//         rating: Number(rating),
//         comment,
//         user: req.user._id,
//       };

//       product.reviews.push(review);

//       product.numReviews = product.reviews.length;

//       product.rating =
//         product.reviews.reduce((acc, item) => item.rating + acc, 0) /
//         product.reviews.length;

//       await product.save();
//       res.status(201).json({ message: "Review added" });
//     } else {
//       res.status(404);
//       throw new Error("Product not found");
//     }
//   } catch (error) {
//     console.error(error);
//     res.status(400).json(error.message);
//   }
// });

// const fetchTopProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find({}).sort({ rating: -1 }).limit(4);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json(error.message);
//   }
// });

// const fetchNewProducts = asyncHandler(async (req, res) => {
//   try {
//     const products = await Product.find().sort({ _id: -1 }).limit(5);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(400).json(error.message);
//   }
// });

// const filterProducts = asyncHandler(async (req, res) => {
//   try {
//     const { checked, radio } = req.body;

//     let args = {};
//     if (checked.length > 0) args.category = checked;
//     if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };

//     const products = await Product.find(args);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// export {
//   addProduct,
//   updateProductDetails,
//   removeProduct,
//   fetchProducts,
//   fetchProductById,
//   fetchAllProducts,
//   addProductReview,
//   fetchTopProducts,
//   fetchNewProducts,
//   filterProducts,
// };
