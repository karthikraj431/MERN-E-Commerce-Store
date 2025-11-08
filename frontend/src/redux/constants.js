    // ALWAYS point frontend → backend
    export const BASE_URL = import.meta.env.VITE_API_URL;

export const UPLOAD_URL = `${BASE_URL}/api/upload`;
export const PRODUCT_URL = `${BASE_URL}/api/products`;
export const ORDERS_URL = `${BASE_URL}/api/orders`;
export const USERS_URL = `${BASE_URL}/api/users`;
export const PAYPAL_URL = `${BASE_URL}/api/config/paypal`;
export const CATEGORY_URL = `${BASE_URL}/api/category`;

    // API endpoints (no typos, no extra words)
    // export const USERS_URL = `${BASE_URL}/api/users`;
    // export const CATEGORY_URL = `${BASE_URL}/api/category`;
    // export const PRODUCT_URL = `${BASE_URL}/api/products`;   // ← this name matters
    // export const UPLOAD_URL = `${BASE_URL}/api/upload`;
    // export const ORDERS_URL = `${BASE_URL}/api/orders`;
    // export const PAYPAL_URL = `${BASE_URL}/api/config/paypal`;



// export const BASE_URL = "http://localhost:5000";

// export const USERS_URL = `${BASE_URL}/api/users`;
// export const CATEGORY_URL = `${BASE_URL}/api/category`;
// export const PRODUCT_URL = `${BASE_URL}/api/products`;   // ✅ FIXED
// export const UPLOAD_URL = `${BASE_URL}/api/upload`;
// export const ORDERS_URL = `${BASE_URL}/api/orders`;
// export const PAYPAL_URL = `${BASE_URL}/api/config/paypal`;





// export const BASE_URL = "";
// export const USERS_URL = "/api/users";
// export const CATEGORY_URL = "/api/category";
// export const PRODUCT_URL = "/api/products";
// export const UPLOAD_URL = "/api/upload";
// export const ORDERS_URL = "/api/orders";
// export const PAYPAL_URL = "/api/config/paypal";
