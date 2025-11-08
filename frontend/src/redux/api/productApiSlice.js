import { PRODUCT_URL, UPLOAD_URL } from "../constants";
import { apiSlice } from "./apiSlice";

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({ keyword }) => ({
        url: `${PRODUCT_URL}`,
        params: { keyword },
      }),
      keepUnusedDataFor: 5,
      providesTags: ["Products"],
    }),

    getProductById: builder.query({
      query: (productId) => `${PRODUCT_URL}/${productId}`,
    }),

    allProducts: builder.query({
      query: () => `${PRODUCT_URL}/allProducts`,
    }),

    getProductDetails: builder.query({
      query: (productId) => ({
        url: `${PRODUCT_URL}/${productId}`,
      }),
      keepUnusedDataFor: 5,
    }),

    // CREATE PRODUCT (send JSON)
    createProduct: builder.mutation({
  query: (product) => ({
    url: PRODUCT_URL,
    method: "POST",
    body: product,
  }),
}),

    // UPDATE can remain FormData if you plan to allow image replace there
    updateProduct: builder.mutation({
      query: ({ productId, formData }) => ({
        url: `${PRODUCT_URL}/${productId}`,
        method: "PUT",
        body: formData,
      }),
    }),

//     uploadProductImage: builder.mutation({
//   query: (formData) => ({
//     url: `${UPLOAD_URL}`,
//     method: "POST",
//     body: formData,
//     headers: {}, // ✅ empty on purpose
//   }),
// }),
uploadProductImage: builder.mutation({
  query: (formData) => ({
    url: `${UPLOAD_URL}`,
    method: "POST",
    body: formData,
  }),
}),




    deleteProduct: builder.mutation({
      query: (productId) => ({
        url: `${PRODUCT_URL}/${productId}`,
        method: "DELETE",
      }),
    }),

    createReview: builder.mutation({
      query: (data) => ({
        url: `${PRODUCT_URL}/${data.productId}/reviews`,
        method: "POST",
        body: data,
      }),
    }),

    getTopProducts: builder.query({
      query: () => `${PRODUCT_URL}/top`,
      keepUnusedDataFor: 5,
    }),

    getNewProducts: builder.query({
      query: () => `${PRODUCT_URL}/new`,
      keepUnusedDataFor: 5,
    }),

    getFilteredProducts: builder.query({
      query: ({ checked, radio }) => ({
        url: `${PRODUCT_URL}/filtered-products`,
        method: "POST",
        body: { checked, radio },
      }),
    }),
  }),
});

export const {
  useGetProductByIdQuery,
  useGetProductsQuery,
  useGetProductDetailsQuery,
  useAllProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useCreateReviewMutation,
  useGetTopProductsQuery,
  useGetNewProductsQuery,
  useUploadProductImageMutation,
  useGetFilteredProductsQuery,
} = productApiSlice;




// import { PRODUCT_URL, UPLOAD_URL } from "../constants";
// import { apiSlice } from "./apiSlice";

// export const productApiSlice = apiSlice.injectEndpoints({
//   endpoints: (builder) => ({

//     getProducts: builder.query({
//       query: ({ keyword }) => ({
//         url: `${PRODUCT_URL}`,
//         params: { keyword },
//       }),
//       keepUnusedDataFor: 5,
//       providesTags: ["Products"],
//     }),

//     getProductById: builder.query({
//       query: (productId) => `${PRODUCT_URL}/${productId}`,
//     }),

//     allProducts: builder.query({
//       query: () => `${PRODUCT_URL}/allProducts`,
//     }),

//     getProductDetails: builder.query({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//       }),
//       keepUnusedDataFor: 5,
//     }),

//     // ✅ CREATE PRODUCT (send JSON)
//     createProduct: builder.mutation({
//   query: (product) => ({
//     url: PRODUCT_URL,
//     method: "POST",
//     body: product,
//   }),
// }),


//     updateProduct: builder.mutation({
//       query: ({ productId, formData }) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "PUT",
//         body: formData,
//       }),
//     }),

//     // ✅ Upload image separately (FormData)
//     uploadProductImage: builder.mutation({
//       query: (formData) => ({
//         url: `${UPLOAD_URL}`,
//         method: "POST",
//         body: formData,
//       }),
//     }),

//     deleteProduct: builder.mutation({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "DELETE",
//       }),
//     }),

//     createReview: builder.mutation({
//       query: (data) => ({
//         url: `${PRODUCT_URL}/${data.productId}/reviews`,
//         method: "POST",
//         body: data,
//       }),
//     }),

//     getTopProducts: builder.query({
//       query: () => `${PRODUCT_URL}/top`,
//       keepUnusedDataFor: 5,
//     }),

//     getNewProducts: builder.query({
//       query: () => `${PRODUCT_URL}/new`,
//       keepUnusedDataFor: 5,
//     }),

//     getFilteredProducts: builder.query({
//       query: ({ checked, radio }) => ({
//         url: `${PRODUCT_URL}/filtered-products`,
//         method: "POST",
//         body: { checked, radio },
//       }),
//     }),
//   }),
// });

// export const {
//   useGetProductByIdQuery,
//   useGetProductsQuery,
//   useGetProductDetailsQuery,
//   useAllProductsQuery,
//   useCreateProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
//   useCreateReviewMutation,
//   useGetTopProductsQuery,
//   useGetNewProductsQuery,
//   useUploadProductImageMutation,
//   useGetFilteredProductsQuery,
// } = productApiSlice;


// import { PRODUCT_URL, UPLOAD_URL } from "../constants";
// import { apiSlice } from "./apiSlice";

// export const productApiSlice = apiSlice.injectEndpoints({
//   endpoints: (builder) => ({

//     // ✅ GET ALL PRODUCTS
//     getProducts: builder.query({
//       query: ({ keyword }) => ({
//         url: `${PRODUCT_URL}`,
//         params: { keyword },
//       }),
//       keepUnusedDataFor: 5,
//       providesTags: ["Products"],
//     }),

//     // ✅ GET PRODUCT BY ID
//     getProductById: builder.query({
//       query: (productId) => `${PRODUCT_URL}/${productId}`,
//       providesTags: (result, error, productId) => [
//         { type: "Product", id: productId },
//       ],
//     }),

//     // ✅ GET ALL PRODUCTS (ADMIN)
//     allProducts: builder.query({
//       query: () => `${PRODUCT_URL}/allProducts`,
//     }),

//     // ✅ PRODUCT DETAILS
//     getProductDetails: builder.query({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//       }),
//       keepUnusedDataFor: 5,
//     }),

//     // ✅ CREATE PRODUCT (FormData)
//     createProduct: builder.mutation({
//       query: (formData) => ({
//         url: `${PRODUCT_URL}`,
//         method: "POST",
//         body: formData,               // ✅ Proper FormData upload
//       }),
//       invalidatesTags: ["Product"],
//     }),

//     // ✅ UPDATE PRODUCT (FormData)
//     updateProduct: builder.mutation({
//       query: ({ productId, formData }) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "PUT",
//         body: formData,               // ✅ Proper FormData upload
//       }),
//       invalidatesTags: ["Product"],
//     }),

//     // ✅ UPLOAD IMAGE (FormData)
//     uploadProductImage: builder.mutation({
//       query: (formData) => ({
//         url: `${UPLOAD_URL}`,
//         method: "POST",
//         body: formData,               // ✅ LET RTK HANDLE MULTIPART
//         // ❌ DO NOT SET HEADERS HERE
//       }),
//     }),

//     // ✅ DELETE PRODUCT
//     deleteProduct: builder.mutation({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "DELETE",
//       }),
//       providesTags: ["Product"],
//     }),

//     // ✅ CREATE REVIEW
//     createReview: builder.mutation({
//       query: (data) => ({
//         url: `${PRODUCT_URL}/${data.productId}/reviews`,
//         method: "POST",
//         body: data,
//       }),
//     }),

//     // ✅ TOP PRODUCTS
//     getTopProducts: builder.query({
//       query: () => `${PRODUCT_URL}/top`,
//       keepUnusedDataFor: 5,
//     }),

//     // ✅ NEW PRODUCTS
//     getNewProducts: builder.query({
//       query: () => `${PRODUCT_URL}/new`,
//       keepUnusedDataFor: 5,
//     }),

//     // ✅ FILTERED PRODUCTS
//     getFilteredProducts: builder.query({
//       query: ({ checked, radio }) => ({
//         url: `${PRODUCT_URL}/filtered-products`,
//         method: "POST",
//         body: { checked, radio },
//       }),
//     }),
//   }),
// });

// export const {
//   useGetProductByIdQuery,
//   useGetProductsQuery,
//   useGetProductDetailsQuery,
//   useAllProductsQuery,
//   useCreateProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
//   useCreateReviewMutation,
//   useGetTopProductsQuery,
//   useGetNewProductsQuery,
//   useUploadProductImageMutation,
//   useGetFilteredProductsQuery,
// } = productApiSlice;



// import { PRODUCT_URL, UPLOAD_URL } from "../constants";
// import { apiSlice } from "./apiSlice";

// export const productApiSlice = apiSlice.injectEndpoints({
//   endpoints: (builder) => ({
//     getProducts: builder.query({
//       query: ({ keyword }) => ({
//         url: `${PRODUCT_URL}`,
//         params: { keyword },
//       }),
//       keepUnusedDataFor: 5,
//       providesTags: ["Products"],
//     }),

//     getProductById: builder.query({
//       query: (productId) => `${PRODUCT_URL}/${productId}`,
//       providesTags: (result, error, productId) => [
//         { type: "Product", id: productId },
//       ],
//     }),

//     allProducts: builder.query({
//       query: () => `${PRODUCT_URL}/allProducts`,
//     }),

//     getProductDetails: builder.query({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//       }),
//       keepUnusedDataFor: 5,
//     }),

//     createProduct: builder.mutation({
//       query: (productData) => ({
//         url: `${PRODUCT_URL}`,
//         method: "POST",
//         body: productData,
//       }),
//       invalidatesTags: ["Product"],
//     }),

//     updateProduct: builder.mutation({
//       query: ({ productId, formData }) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "PUT",
//         body: formData,
//       }),
//     }),

//     uploadProductImage: builder.mutation({
//       query: (data) => ({
//         url: `${UPLOAD_URL}`,
//         method: "POST",
//         body: data,
//       }),
//     }),

//     deleteProduct: builder.mutation({
//       query: (productId) => ({
//         url: `${PRODUCT_URL}/${productId}`,
//         method: "DELETE",
//       }),
//       providesTags: ["Product"],
//     }),

//     createReview: builder.mutation({
//       query: (data) => ({
//         url: `${PRODUCT_URL}/${data.productId}/reviews`,
//         method: "POST",
//         body: data,
//       }),
//     }),

//     getTopProducts: builder.query({
//       query: () => `${PRODUCT_URL}/top`,
//       keepUnusedDataFor: 5,
//     }),

//     getNewProducts: builder.query({
//       query: () => `${PRODUCT_URL}/new`,
//       keepUnusedDataFor: 5,
//     }),

//     getFilteredProducts: builder.query({
//       query: ({ checked, radio }) => ({
//         url: `${PRODUCT_URL}/filtered-products`,
//         method: "POST",
//         body: { checked, radio },
//       }),
//     }),
//   }),
// });

// export const {
//   useGetProductByIdQuery,
//   useGetProductsQuery,
//   useGetProductDetailsQuery,
//   useAllProductsQuery,
//   useCreateProductMutation,
//   useUpdateProductMutation,
//   useDeleteProductMutation,
//   useCreateReviewMutation,
//   useGetTopProductsQuery,
//   useGetNewProductsQuery,
//   useUploadProductImageMutation,
//   useGetFilteredProductsQuery,
// } = productApiSlice;
