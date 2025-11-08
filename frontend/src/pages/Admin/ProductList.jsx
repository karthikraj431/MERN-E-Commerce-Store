import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";                     // ✅ using axios for image upload
import {
  useCreateProductMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";

const ProductList = () => {
  const [image, setImage] = useState(""); 
  const [imageUrl, setImageUrl] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState(0);

  const navigate = useNavigate();

  const [createProduct] = useCreateProductMutation();
  const { data: categories } = useFetchCategoriesQuery();

  // ✅ IMAGE UPLOAD (axios)
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    console.log("FILE SELECTED:", file);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      console.log("UPLOAD RESPONSE:", data);

      setImage(data.image); 
      setImageUrl(data.image);

      toast.success("Image uploaded successfully");

    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      toast.error(err?.response?.data?.message || "Upload failed");
    }
  };

  // ✅ PRODUCT SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) return toast.error("Upload an image first");
    if (!category) return toast.error("Select category");

    console.log("Submitting product:", {
      name, image, price, category, quantity, brand, countInStock: stock
    });

    try {
      const productData = {
        name,
        image,
        description,
        price: Number(price),
        category,
        quantity: Number(quantity),
        brand,
        countInStock: Number(stock),
      };

      const res = await createProduct(productData).unwrap();
      toast.success(`${res.name} created successfully`);
      navigate("/admin/productlist");

    } catch (error) {
      console.error("CREATE PRODUCT ERROR:", error);
      toast.error(error?.data?.message || "Product creation failed");
    }
  };

  return (
    <div className="container xl:mx-[9rem] sm:mx-[0]">
      <div className="flex flex-col md:flex-row">
        <AdminMenu />

        <div className="md:w-3/4 p-3">
          <h2 className="h-12">Create Product</h2>

          {imageUrl && (
            <div className="text-center">
              <img src={imageUrl} alt="product" className="mx-auto max-h-[200px]" />
            </div>
          )}

          {/* ✅ Correct File Input */}
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={uploadFileHandler}
            className="hidden"
          />
          <label
            htmlFor="image-upload"
            className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11"
          >
            {image ? image.split("/").pop() : "Upload Image"}
          </label>

          {/* ✅ FORM */}
          <div className="p-3">

            <div className="flex flex-wrap">
              <div>
                <label>Name</label>
                <input
                  type="text"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="ml-10">
                <label>Price</label>
                <input
                  type="number"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap">
              <div>
                <label>Quantity</label>
                <input
                  type="number"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <div className="ml-10">
                <label>Brand</label>
                <input
                  type="text"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
            </div>

            <label>Description</label>
            <textarea
              className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="flex justify-between">
              <div>
                <label>Count In Stock</label>
                <input
                  type="number"
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                />
              </div>

              <div>
                <label>Category</label>
                <select
                  className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">-- Select --</option>
                  {categories?.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
            >
              Submit
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductList;



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   // useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState("");           // "/uploads/xxx.jpg"
//   const [imageUrl, setImageUrl] = useState(null);   // preview
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);

//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   // ✅ Upload Image Handler
//   const uploadFileHandler = async (e) => {
//   const file = e.target.files[0];
//   console.log("FILE SELECTED:", file);

//   const formData = new FormData();
//   formData.append("image", file);

//   try {
//     const { data } = await axios.post(
//       "http://localhost:5000/api/upload",
//       formData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         withCredentials: true,
//       }
//     );

//     console.log("UPLOAD RESPONSE:", data);

//     setImage(data.image);
//     setImageUrl(data.image);
//     toast.success("Image uploaded successfully");

//   } catch (error) {
//     console.error("UPLOAD ERROR:", error);
//     toast.error(error?.response?.data?.message || "Upload failed");
//   }
// };


//   // ✅ Submit Product
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     console.log("Submitting product:", {
//       name,
//       image,
//       price,
//       category,
//       quantity,
//       brand,
//       countInStock: stock,
//     });

//     if (!image) return toast.error("Upload an image first");
//     if (!category) return toast.error("Select category");

//     try {
//       const productData = {
//         name,
//         image,
//         description,
//         price: Number(price),
//         category,
//         quantity: Number(quantity),
//         brand,
//         countInStock: Number(stock),
//       };

//       const res = await createProduct(productData).unwrap();

//       toast.success(`${res.name} created successfully`);
//       navigate("/admin/productlist");

//     } catch (error) {
//       console.error("CREATE PRODUCT ERROR:", error);
//       toast.error(error?.data?.message || "Product creation failed");
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />

//         <div className="md:w-3/4 p-3">
//           <h2 className="h-12">Create Product</h2>

//           {imageUrl && (
//             <div className="text-center">
//               <img src={imageUrl} alt="product" className="mx-auto max-h-[200px]" />
//             </div>
//           )}

//           {/* ✅ Correct File Input */}
//           <input
//             id="image-upload"
//             type="file"
//             accept="image/*"
//             onChange={uploadFileHandler}
//             className="hidden"
//           />
//           <label
//             htmlFor="image-upload"
//             className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11"
//           >
//             {image ? image.split("/").pop() : "Upload Image"}
//           </label>

//           {/* ✅ FORM */}
//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div>
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Price</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-wrap">
//               <div>
//                 <label>Quantity</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>
//               <div className="ml-10">
//                 <label>Brand</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label>Description</label>
//             <textarea
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             />

//             <div className="flex justify-between">
//               <div>
//                 <label>Count In Stock</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <label>Category</label>
//                 <select
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   <option value="">-- Select --</option>
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>{c.name}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState(""); // uploaded image URL: "/uploads/xxx.jpg"
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);
//   const [imageUrl, setImageUrl] = useState(null);

//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   // ✅ Upload image first
//   const uploadFileHandler = async (e) => {
//     const formData = new FormData();
//     formData.append("image", e.target.files[0]);

//     try {
//       const res = await uploadProductImage(formData).unwrap();
//       setImage(res.image);     // "/uploads/xxx.jpg"
//       setImageUrl(res.image);  // preview
//       toast.success(res.message);
//     } catch (error) {
//       toast.error(error?.data?.message || error.error);
//     }
//   };

//   // ✅ Submit product
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       toast.error("Please upload an image first");
//       return;
//     }
//     if (!category) {
//       toast.error("Please select a category");
//       return;
//     }

//     // ✅ DEBUG LOG (requested by you)
//     console.log("Submitting product:", {
//       name,
//       image,
//       price,
//       category,
//       quantity,
//       brand,
//       countInStock: stock,
//     });

//     try {
//       const productData = {
//         name,
//         image,
//         description,
//         price: Number(price),
//         category,
//         quantity: Number(quantity),
//         brand,
//         countInStock: Number(stock),
//       };

//       const res = await createProduct(productData).unwrap();
//       toast.success(`${res.name} created successfully`);

//       navigate("/admin/productlist");
//     } catch (error) {
//       console.error("PRODUCT CREATE ERROR:", error);
//       toast.error(error?.data?.message || "Product create failed. Try Again.");
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />
//         <div className="md:w-3/4 p-3">
//           <div className="h-12">Create Product</div>

//           {imageUrl && (
//             <div className="text-center">
//               <img
//                 src={imageUrl}
//                 alt="product"
//                 className="block mx-auto max-h-[200px]"
//               />
//             </div>
//           )}

//           <div className="mb-3 relative">
//   <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
//     {image ? image.split("/").pop() : "Upload Image"}
//   </label>

//   <input
//     type="file"
//     name="image"
//     accept="image/*"
//     onChange={uploadFileHandler}
//     className="absolute inset-0 opacity-0 cursor-pointer"
//   />
// </div>


//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div>
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Price</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-wrap">
//               <div>
//                 <label>Quantity</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Brand</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label>Description</label>
//             <textarea
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>

//             <div className="flex justify-between">
//               <div>
//                 <label>Count In Stock</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Category</label>
//                 <select
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   <option value="">-- Select --</option>
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;




// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState(""); // uploaded image URL: "/uploads/xxx.jpg"
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);
//   const [imageUrl, setImageUrl] = useState(null);

//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   const uploadFileHandler = async (e) => {
//     const formData = new FormData();
//     formData.append("image", e.target.files[0]);

//     try {
//       const res = await uploadProductImage(formData).unwrap();
//       setImage(res.image);     // "/uploads/xxx.jpg"
//       setImageUrl(res.image);  // preview
//       toast.success(res.message);
//     } catch (error) {
//       toast.error(error?.data?.message || error.error);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       toast.error("Please upload an image first");
//       return;
//     }
//     if (!category) {
//       toast.error("Please select a category");
//       return;
//     }

//     try {
//       const productData = {
//         name,
//         image,
//         description,
//         price: Number(price),
//         category,
//         quantity: Number(quantity),
//         brand,
//         countInStock: Number(stock),
//       };

//       const res = await createProduct(productData).unwrap();
//       toast.success(`${res.name} created successfully`);
//       navigate("/admin/productlist");
//     } catch (error) {
//       console.error("PRODUCT CREATE ERROR:", error);
//       toast.error(error?.data?.message || "Product create failed. Try Again.");
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />
//         <div className="md:w-3/4 p-3">
//           <div className="h-12">Create Product</div>

//           {imageUrl && (
//             <div className="text-center">
//               <img
//                 src={imageUrl}
//                 alt="product"
//                 className="block mx-auto max-h-[200px]"
//               />
//             </div>
//           )}

//           <div className="mb-3">
//             <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
//               {image ? image.split("/").pop() : "Upload Image"}
//               <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={uploadFileHandler}
//                 className="hidden"
//               />
//             </label>
//           </div>

//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div>
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Price</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-wrap">
//               <div>
//                 <label>Quantity</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Brand</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label>Description</label>
//             <textarea
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>

//             <div className="flex justify-between">
//               <div>
//                 <label>Count In Stock</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Category</label>
//                 <select
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   <option value="">-- Select --</option>
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState("");      // uploaded image URL
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);
//   const [imageUrl, setImageUrl] = useState(null);

//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   // ✅ Upload image first
//   const uploadFileHandler = async (e) => {
//     const formData = new FormData();
//     formData.append("image", e.target.files[0]);

//     try {
//       const res = await uploadProductImage(formData).unwrap();
//       setImage(res.image);        // "/uploads/xxx.jpg"
//       setImageUrl(res.image);
//       toast.success(res.message);
//     } catch (error) {
//       toast.error(error?.data?.message || error.error);
//     }
//   };

//   // ✅ Submit product (send JSON, NOT FormData)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       toast.error("Please upload an image first");
//       return;
//     }

//     try {
//       const productData = {
//         name,
//         image,
//         description,
//         price,
//         category,
//         quantity,
//         brand,
//         countInStock: stock,
//       };

//       const res = await createProduct(productData).unwrap();
//       toast.success(`${res.name} created successfully`);

//       navigate("/admin/productlist");
//     } catch (error) {
//       console.error("PRODUCT CREATE ERROR:", error);
//       toast.error(error?.data?.message || "Product create failed. Try Again.");
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />
//         <div className="md:w-3/4 p-3">
//           <div className="h-12">Create Product</div>

//           {imageUrl && (
//             <div className="text-center">
//               <img
//                 src={imageUrl}
//                 alt="product"
//                 className="block mx-auto max-h-[200px]"
//               />
//             </div>
//           )}

//           <div className="mb-3">
//             <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
//               {image ? image.split("/").pop() : "Upload Image"}

//               <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={uploadFileHandler}
//                 className="hidden"
//               />
//             </label>
//           </div>

//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div>
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Price</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-wrap">
//               <div>
//                 <label>Quantity</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Brand</label>
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label>Description</label>
//             <textarea
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>

//             <div className="flex justify-between">
//               <div>
//                 <label>Count In Stock</label>
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Category</label>
//                 <select
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState("");           // stores uploaded path
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);
//   const [imageUrl, setImageUrl] = useState(null);

//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   // ✅ UPLOAD IMAGE FIRST
//   const uploadFileHandler = async (e) => {
//     const formData = new FormData();
//     formData.append("image", e.target.files[0]);

//     try {
//       const res = await uploadProductImage(formData).unwrap();

//       toast.success(res.message);
//       setImage(res.image);        // "/uploads/xxx.jpg"
//       setImageUrl(res.image);     // preview
//     } catch (error) {
//       toast.error(error?.data?.message || error.error);
//     }
//   };

//   // ✅ SUBMIT PRODUCT AFTER IMAGE IS UPLOADED
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!image) {
//       toast.error("Please upload an image first");
//       return;
//     }

//     try {
//       const productData = new FormData();
//       productData.append("image", image);           // ✅ Correct: backend expects string path
//       productData.append("name", name);
//       productData.append("description", description);
//       productData.append("price", price);
//       productData.append("category", category);
//       productData.append("quantity", quantity);
//       productData.append("brand", brand);
//       productData.append("countInStock", stock);

//       const res = await createProduct(productData).unwrap();   // ✅ Correct unwrapping

//       toast.success(`${res.name} created successfully`);
//       navigate("/admin/products");

//     } catch (error) {
//       console.error("PRODUCT CREATE ERROR:", error);
//       toast.error(error?.data?.message || "Product create failed. Try Again.");
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />
//         <div className="md:w-3/4 p-3">
//           <div className="h-12">Create Product</div>

//           {imageUrl && (
//             <div className="text-center">
//               <img
//                 src={imageUrl}
//                 alt="product"
//                 className="block mx-auto max-h-[200px]"
//               />
//             </div>
//           )}

//           {/* ✅ FIXED: image.name is invalid. Now shows filename extracted */}
//           <div className="mb-3">
//             <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
//               {image ? image.split("/").pop() : "Upload Image"}

//               <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={uploadFileHandler}
//                 className="hidden"
//               />
//             </label>
//           </div>

//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div className="one">
//                 <label>Name</label> <br />
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>

//               <div className="two ml-10">
//                 <label>Price</label> <br />
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-wrap">
//               <div>
//                 <label>Quantity</label> <br />
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>

//               <div className="ml-10">
//                 <label>Brand</label> <br />
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label>Description</label>
//             <textarea
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>

//             <div className="flex justify-between">
//               <div>
//                 <label>Count In Stock</label> <br />
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Category</label> <br />
//                 <select
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   useCreateProductMutation,
//   useUploadProductImageMutation,
// } from "../../redux/api/productApiSlice";
// import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
// import { toast } from "react-toastify";
// import AdminMenu from "./AdminMenu";

// const ProductList = () => {
//   const [image, setImage] = useState("");
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [category, setCategory] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [brand, setBrand] = useState("");
//   const [stock, setStock] = useState(0);
//   const [imageUrl, setImageUrl] = useState(null);
//   const navigate = useNavigate();

//   const [uploadProductImage] = useUploadProductImageMutation();
//   const [createProduct] = useCreateProductMutation();
//   const { data: categories } = useFetchCategoriesQuery();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const productData = new FormData();
//       productData.append("image", image);
//       productData.append("name", name);
//       productData.append("description", description);
//       productData.append("price", price);
//       productData.append("category", category);
//       productData.append("quantity", quantity);
//       productData.append("brand", brand);
//       productData.append("countInStock", stock);

//       const { data } = await createProduct(productData);

//       if (data.error) {
//         toast.error("Product create failed. Try Again.");
//       } else {
//         toast.success(`${data.name} is created`);
//         navigate("/");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Product create failed. Try Again.");
//     }
//   };

//   const uploadFileHandler = async (e) => {
//     const formData = new FormData();
//     formData.append("image", e.target.files[0]);

//     try {
//       const res = await uploadProductImage(formData).unwrap();
//       toast.success(res.message);
//       setImage(res.image);
//       setImageUrl(res.image);
//     } catch (error) {
//       toast.error(error?.data?.message || error.error);
//     }
//   };

//   return (
//     <div className="container xl:mx-[9rem] sm:mx-[0]">
//       <div className="flex flex-col md:flex-row">
//         <AdminMenu />
//         <div className="md:w-3/4 p-3">
//           <div className="h-12">Create Product</div>

//           {imageUrl && (
//             <div className="text-center">
//               <img
//                 src={imageUrl}
//                 alt="product"
//                 className="block mx-auto max-h-[200px]"
//               />
//             </div>
//           )}

//           <div className="mb-3">
//             <label className="border text-white px-4 block w-full text-center rounded-lg cursor-pointer font-bold py-11">
//               {image ? image.name : "Upload Image"}

//               <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={uploadFileHandler}
//                 className={!image ? "hidden" : "text-white"}
//               />
//             </label>
//           </div>

//           <div className="p-3">
//             <div className="flex flex-wrap">
//               <div className="one">
//                 <label htmlFor="name">Name</label> <br />
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//               </div>
//               <div className="two ml-10 ">
//                 <label htmlFor="name block">Price</label> <br />
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                 />
//               </div>
//             </div>
//             <div className="flex flex-wrap">
//               <div className="one">
//                 <label htmlFor="name block">Quantity</label> <br />
//                 <input
//                   type="number"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={quantity}
//                   onChange={(e) => setQuantity(e.target.value)}
//                 />
//               </div>
//               <div className="two ml-10 ">
//                 <label htmlFor="name block">Brand</label> <br />
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={brand}
//                   onChange={(e) => setBrand(e.target.value)}
//                 />
//               </div>
//             </div>

//             <label htmlFor="" className="my-5">
//               Description
//             </label>
//             <textarea
//               type="text"
//               className="p-2 mb-3 bg-[#101011] border rounded-lg w-[95%] text-white"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//             ></textarea>

//             <div className="flex justify-between">
//               <div>
//                 <label htmlFor="name block">Count In Stock</label> <br />
//                 <input
//                   type="text"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   value={stock}
//                   onChange={(e) => setStock(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="">Category</label> <br />
//                 <select
//                   placeholder="Choose Category"
//                   className="p-4 mb-3 w-[30rem] border rounded-lg bg-[#101011] text-white"
//                   onChange={(e) => setCategory(e.target.value)}
//                 >
//                   {categories?.map((c) => (
//                     <option key={c._id} value={c._id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button
//               onClick={handleSubmit}
//               className="py-4 px-10 mt-5 rounded-lg text-lg font-bold bg-pink-600"
//             >
//               Submit
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductList;
