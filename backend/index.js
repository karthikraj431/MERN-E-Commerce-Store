// packages
import path from "path";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Utils
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();
const port = process.env.PORT || 5000;

connectDB();

const app = express();

// ✅ CORS — LOCAL + PRODUCTION (Render)
app.use(
  cors({
    origin: [
      "http://localhost:5173",                        // local dev
      "https://webcart-e-commerce.netlify.app",     // ✅ replace with your real Netlify URL
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);


// ✅ Multer upload MUST COME BEFORE JSON BODY PARSER
app.use("/api/upload", uploadRoutes);

// ✅ JSON parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Cookie parser
app.use(cookieParser());

// ✅ API Routes
app.use("/api/users", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// ✅ PayPal Config (Render will serve PAYPAL_CLIENT_ID)
app.get("/api/config/paypal", (req, res) => {
  res.send({ clientId: process.env.PAYPAL_CLIENT_ID || "sb" });
});

// ✅ Serve uploads folder for images
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ DEPLOYMENT: Serve frontend (if you host frontend on Render)
if (process.env.NODE_ENV === "production") {
  const frontendPath = path.join(__dirname, "/frontend/dist");

  app.use(express.static(frontendPath));

  app.get("*", (req, res) =>
    res.sendFile(path.resolve(frontendPath, "index.html"))
  );
}

app.listen(port, () => console.log(`✅ Server running on port: ${port}`));




// // packages
// import path from "path";
// import express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";

// // Utils
// import connectDB from "./config/db.js";
// import userRoutes from "./routes/userRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// dotenv.config();
// const port = process.env.PORT || 5000;

// connectDB();

// const app = express();

// // ✅ CORS FIRST
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );

// // ✅ Multer upload BEFORE json parsing
// app.use("/api/upload", uploadRoutes);

// // ✅ Body parsers
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use(cookieParser());

// // ✅ ROUTES
// app.use("/api/users", userRoutes);
// app.use("/api/category", categoryRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes);

// // ✅ PayPal (unused but kept)
// app.get("/api/config/paypal", (req, res) => {
//   res.send({ clientId: process.env.PAYPAL_CLIENT_ID || "sb" }); // "sb" fallback for sandbox
// });

// // app.get("/api/config/paypal", (req, res) => {
// //   res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
// // });

// // ✅ STATIC UPLOAD FOLDER
// const __dirname = path.resolve();
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.listen(port, () => console.log(`✅ Server running on port: ${port}`));




// // packages
// import path from "path";
// import express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";

// // Utiles
// import connectDB from "./config/db.js";
// import userRoutes from "./routes/userRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// dotenv.config();
// const port = process.env.PORT || 5000;

// connectDB();

// const app = express();

// // ✅ FIX 1 — ENABLE CORS BEFORE EVERYTHING ELSE
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// // ✅ FIX 2 — MULTER UPLOAD MUST COME BEFORE JSON BODY PARSER
// app.use("/api/upload", uploadRoutes);

// // ✅ FIX 3 — Parse JSON + Form Data AFTER upload
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ FIX 4 — Cookie parsing
// app.use(cookieParser());

// // ✅ ROUTES
// app.use("/api/users", userRoutes);
// app.use("/api/category", categoryRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes);

// app.get("/api/config/paypal", (req, res) => {
//   res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
// });

// // ✅ FIX 5 — Correct uploads folder path
// const __dirname = path.resolve();
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ✅ START SERVER
// app.listen(port, () => console.log(`✅ Server running on port: ${port}`));


// // packages
// import path from "path";
// import express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";

// // Utiles
// import connectDB from "./config/db.js";
// import userRoutes from "./routes/userRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// dotenv.config();
// const port = process.env.PORT || 5000;

// connectDB();

// const app = express();

// // ✅ FIX 1 — ENABLE CORS BEFORE EVERYTHING ELSE
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// // ✅ FIX 2 — Parse JSON + Form Data
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ FIX 3 — Cookie parsing
// app.use(cookieParser());

// // ✅ ROUTES
// app.use("/api/users", userRoutes);
// app.use("/api/category", categoryRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/upload", uploadRoutes);
// app.use("/api/orders", orderRoutes);

// app.get("/api/config/paypal", (req, res) => {
//   res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
// });

// // ✅ FIX 4 — Correct uploads folder path
// const __dirname = path.resolve();
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ✅ START SERVER
// app.listen(port, () => console.log(`✅ Server running on port: ${port}`));

// // packages
// import path from "path";
// import express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";

// // Utiles
// import connectDB from "./config/db.js";
// import userRoutes from "./routes/userRoutes.js";
// import categoryRoutes from "./routes/categoryRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// dotenv.config();
// const port = process.env.PORT || 5000;

// connectDB();

// const app = express();

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// app.use("/api/users", userRoutes);
// app.use("/api/category", categoryRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/upload", uploadRoutes);
// app.use("/api/orders", orderRoutes);

// app.get("/api/config/paypal", (req, res) => {
//   res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
// });

// const __dirname = path.resolve();
// app.use("/uploads", express.static(path.join(__dirname + "/uploads")));

// app.listen(port, () => console.log(`Server running on port: ${port}`));
