import path from "path";
import express from "express";
import fs from "fs";
import multer from "multer";

const router = express.Router();
const __dirname = path.resolve();

// ✅ Ensure uploads directory exists
const uploadPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);

// ✅ Storage configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `image-${Date.now()}${ext}`);
  },
});

// ✅ File filter — images only
const fileFilter = (req, file, cb) => {
  const allowed = /jpg|jpeg|png|webp/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype.toLowerCase();

  if (allowed.test(ext) && allowed.test(mime)) {
    cb(null, true);
  } else {
    cb(new Error("Images only"), false);
  }
};

const upload = multer({ storage, fileFilter });

// ✅ FINAL UPLOAD ROUTE
router.post("/", (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    const imagePath = `/uploads/${req.file.filename}`;

    return res.status(200).json({
      message: "Image uploaded successfully",
      image: imagePath,
    });
  });
});

export default router;




// import path from "path";
// import express from "express";
// import multer from "multer";
// import fs from "fs";

// const router = express.Router();
// const __dirname = path.resolve();

// // ✅ Ensure uploads folder exists
// const uploadPath = path.join(__dirname, "uploads");
// if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);

// // ✅ STORAGE CONFIG
// const storage = multer.diskStorage({
//   destination(req, file, cb) {
//     cb(null, uploadPath);
//   },
//   filename(req, file, cb) {
//     const ext = path.extname(file.originalname);
//     cb(null, `image-${Date.now()}${ext}`);
//   },
// });

// // ✅ FILE FILTER
// const fileFilter = (req, file, cb) => {
//   const allowed = /jpg|jpeg|png|webp/;
//   if (
//     allowed.test(file.mimetype) &&
//     allowed.test(path.extname(file.originalname).toLowerCase())
//   ) {
//     cb(null, true);
//   } else {
//     cb(new Error("Images only"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });
// const uploadSingle = upload.single("image");


// // ✅ ✅ ✅ DEBUG LOGS ADDED — DO NOT REMOVE ✅ ✅ ✅

// router.post("/", (req, res, next) => {
//   console.log("✅ Upload endpoint HIT");
//   console.log("REQ HEADERS:", req.headers);
//   next();
// });

// router.post("/", (req, res) => {
//   uploadSingle(req, res, (err) => {
//     console.log("✅ Multer Callback Triggered");

//     if (err) {
//       console.log("❌ Multer ERROR:", err.message);
//       return res.status(400).json({ message: err.message });
//     }

//     console.log("✅ req.file:", req.file);
//     console.log("✅ req.body:", req.body);

//     if (!req.file) {
//       console.log("❌ NO FILE RECEIVED");
//       return res.status(400).json({ message: "No image file provided" });
//     }

//     const imagePath = `/uploads/${req.file.filename}`;
//     console.log("✅ Image saved at:", imagePath);

//     return res.status(200).json({
//       message: "Image uploaded successfully",
//       image: imagePath,
//     });
//   });
// });

// export default router;


// import path from "path";
// import express from "express";
// import multer from "multer";

// const router = express.Router();
// const __dirname = path.resolve();

// // ✅ Make sure uploads folder exists (create if missing)
// import fs from "fs";
// const uploadPath = path.join(__dirname, "uploads");
// if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);

// const storage = multer.diskStorage({
//   destination(req, file, cb) {
//     cb(null, uploadPath);
//   },
//   filename(req, file, cb) {
//     const ext = path.extname(file.originalname);
//     cb(null, `image-${Date.now()}${ext}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const allowed = /jpg|jpeg|png|webp/;
//   if (allowed.test(file.mimetype) && allowed.test(path.extname(file.originalname).toLowerCase())) {
//     cb(null, true);
//   } else {
//     cb(new Error("Images only"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });
// const uploadSingle = upload.single("image");

// router.post("/", (req, res) => {
//   uploadSingle(req, res, (err) => {
//     if (err) return res.status(400).json({ message: err.message });

//     if (!req.file)
//       return res.status(400).json({ message: "No image file provided" });

//     return res.status(200).json({
//       message: "Image uploaded successfully",
//       image: `/uploads/${req.file.filename}`,
//     });
//   });
// });

// export default router;



// import path from "path";
// import express from "express";
// import multer from "multer";

// const router = express.Router();
// const __dirname = path.resolve();

// // ✅ FIX: ALWAYS save uploads to absolute path
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, path.join(__dirname, "uploads"));
//   },

//   filename: (req, file, cb) => {
//     const extname = path.extname(file.originalname);
//     cb(null, `image-${Date.now()}${extname}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const filetypes = /jpe?g|png|webp/;
//   const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

//   const extname = path.extname(file.originalname).toLowerCase();
//   const mimetype = file.mimetype;

//   if (filetypes.test(extname) && mimetypes.test(mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Images only"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });
// const uploadSingleImage = upload.single("image");

// router.post("/", (req, res) => {
//   uploadSingleImage(req, res, (err) => {
//     if (err) {
//       return res.status(400).send({ message: err.message });
//     }

//     if (!req.file) {
//       return res.status(400).send({ message: "No image file provided" });
//     }

//     res.status(200).send({
//       message: "Image uploaded successfully",
//       image: `/uploads/${req.file.filename}`,
//     });
//   });
// });

// export default router;

// import path from "path";
// import express from "express";
// import multer from "multer";

// const router = express.Router();

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },

//   filename: (req, file, cb) => {
//     const extname = path.extname(file.originalname);
//     cb(null, `${file.fieldname}-${Date.now()}${extname}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const filetypes = /jpe?g|png|webp/;
//   const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

//   const extname = path.extname(file.originalname).toLowerCase();
//   const mimetype = file.mimetype;

//   if (filetypes.test(extname) && mimetypes.test(mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Images only"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });
// const uploadSingleImage = upload.single("image");

// router.post("/", (req, res) => {
//   uploadSingleImage(req, res, (err) => {
//     if (err) {
//       res.status(400).send({ message: err.message });
//     } else if (req.file) {
//       res.status(200).send({
//         message: "Image uploaded successfully",
//         image: `/${req.file.path}`,
//       });
//     } else {
//       res.status(400).send({ message: "No image file provided" });
//     }
//   });
// });

// export default router;
