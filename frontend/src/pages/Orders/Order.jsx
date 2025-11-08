import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Messsage from "../../components/Message";
import Loader from "../../components/Loader";

import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from "../../redux/api/orderApiSlice";

const Order = () => {
  const { id: orderId } = useParams();

  const { data: order, refetch, isLoading, error } =
    useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] =
    useDeliverOrderMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

  const {
    data: paypal,
    isLoading: loadingPayPal,
    error: errorPayPal,
  } = useGetPaypalClientIdQuery();

  // ✅ Load PayPal script when needed
  useEffect(() => {
    if (!paypal?.clientId) return;
    if (!order) return;

    const load = () => {
      paypalDispatch({
        type: "resetOptions",
        value: {
          "client-id": paypal.clientId,
          currency: "USD",
        },
      });
      paypalDispatch({ type: "setLoadingStatus", value: "pending" });
    };

    if (!order.isPaid) load();
  }, [paypal, order, paypalDispatch]);

  // ✅ PayPal create order
  const createOrder = (data, actions) => {
    const value = Number(order?.totalPrice || 0).toFixed(2);

    return actions.order
      .create({
        purchase_units: [{ amount: { value } }],
      })
      .then((orderID) => orderID);
  };

  // ✅ PayPal approve
  const onApprove = (data, actions) => {
    return actions.order.capture().then(async (details) => {
      try {
        await payOrder({ orderId, details }).unwrap();
        await refetch();
        toast.success("Order Paid");
      } catch (e) {
        toast.error(e?.data?.message || e.message || "Payment error");
      }
    });
  };

  const onError = (err) => {
    toast.error(err?.message || "PayPal failed");
  };

  // ✅ Deliver order
  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId).unwrap();
      await refetch();
    } catch (e) {
      toast.error(e?.data?.message || "Failed to deliver");
    }
  };

  // ✅ Loading / API Error checks
  if (isLoading) return <Loader />;

  if (error) {
    return (
      <Messsage variant="danger">
        {error?.data?.message || "Unable to load order"}
      </Messsage>
    );
  }

  // ✅ SAFETY NET: order might be null
  if (!order) {
    return (
      <Messsage variant="danger">Order not found or invalid response.</Messsage>
    );
  }

  return (
    <div className="container flex flex-col ml-[10rem] md:flex-row">
      {/* ---------------- LEFT SIDE ---------------- */}
      <div className="md:w-2/3 pr-4">
        <div className="border gray-300 mt-5 pb-4 mb-5">
          {order.orderItems.length === 0 ? (
            <Messsage>Order is empty</Messsage>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-[80%]">
                <thead className="border-b-2">
                  <tr>
                    <th className="p-2">Image</th>
                    <th className="p-2">Product</th>
                    <th className="p-2 text-center">Quantity</th>
                    <th className="p-2">Unit Price</th>
                    <th className="p-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orderItems.map((item, i) => (
                    <tr key={i}>
                      <td className="p-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover"
                        />
                      </td>
                      <td className="p-2">
                        <Link to={`/product/${item.product}`}>
                          {item.name}
                        </Link>
                      </td>
                      <td className="p-2 text-center">{item.qty}</td>
                      <td className="p-2 text-center">
                        {Number(item.price).toFixed(2)}
                      </td>
                      <td className="p-2 text-center">
                        $ {(item.qty * item.price).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ---------------- RIGHT SIDE ---------------- */}
      <div className="md:w-1/3">
        <div className="mt-5 border-gray-300 pb-4 mb-4">
          <h2 className="text-xl font-bold mb-2">Shipping</h2>

          <p className="mb-4 mt-4">
            <strong className="text-pink-500">Order:</strong> {order._id}
          </p>

          {/* ✅ FIXED user null crash */}
          <p className="mb-4">
            <strong className="text-pink-500">Name:</strong>{" "}
            {order.user?.username || "Unknown User"}
          </p>

          <p className="mb-4">
            <strong className="text-pink-500">Email:</strong>{" "}
            {order.user?.email || "No Email"}
          </p>

          <p className="mb-4">
            <strong className="text-pink-500">Address:</strong>{" "}
            {order.shippingAddress.address}, {order.shippingAddress.city}{" "}
            {order.shippingAddress.postalCode},{" "}
            {order.shippingAddress.country}
          </p>

          <p className="mb-4">
            <strong className="text-pink-500">Method:</strong>{" "}
            {order.paymentMethod}
          </p>

          {order.isPaid ? (
            <Messsage variant="success">Paid on {order.paidAt}</Messsage>
          ) : (
            <Messsage variant="danger">Not paid</Messsage>
          )}
        </div>

        {/* Summary */}
        <h2 className="text-xl font-bold mb-2 mt-[3rem]">Order Summary</h2>
        <div className="flex justify-between mb-2">
          <span>Items</span>
          <span>$ {order.itemsPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span>$ {order.shippingPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Tax</span>
          <span>$ {order.taxPrice}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Total</span>
          <span>$ {order.totalPrice}</span>
        </div>

        {/* PayPal */}
        {!order.isPaid && (
          <div>
            {loadingPay && <Loader />}
            {isPending ? (
              <Loader />
            ) : (
              <PayPalButtons
                createOrder={createOrder}
                onApprove={onApprove}
                onError={onError}
                style={{ layout: "vertical" }}
              />
            )}
          </div>
        )}

        {/* Admin Deliver */}
        {loadingDeliver && <Loader />}
        {userInfo &&
          userInfo.isAdmin &&
          order.isPaid &&
          !order.isDelivered && (
            <button
              type="button"
              className="bg-pink-500 text-white w-full py-2"
              onClick={deliverHandler}
            >
              Mark As Delivered
            </button>
          )}
      </div>
    </div>
  );
};

export default Order;




// import { useEffect } from "react";
// import { Link, useParams } from "react-router-dom";
// import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import Messsage from "../../components/Message"; // keep your component name
// import Loader from "../../components/Loader";

// import {
//   useDeliverOrderMutation,
//   useGetOrderDetailsQuery,
//   useGetPaypalClientIdQuery,
//   usePayOrderMutation,
// } from "../../redux/api/orderApiSlice";

// const Order = () => {
//   const { id: orderId } = useParams();

//   const { data: order, refetch, isLoading, error } =
//     useGetOrderDetailsQuery(orderId);

//   const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
//   const [deliverOrder, { isLoading: loadingDeliver }] =
//     useDeliverOrderMutation();
//   const { userInfo } = useSelector((state) => state.auth);

//   const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();
//   const {
//     data: paypal,
//     isLoading: loadingPaPal,
//     error: errorPayPal,
//   } = useGetPaypalClientIdQuery();

//   useEffect(() => {
//     if (errorPayPal || loadingPaPal) return;
//     if (!paypal?.clientId) return;
//     if (!order) return;

//     // load/refresh paypal client config only when needed
//     const load = async () => {
//       paypalDispatch({
//         type: "resetOptions",
//         value: {
//           "client-id": paypal.clientId,
//           currency: "USD",
//         },
//       });
//       paypalDispatch({ type: "setLoadingStatus", value: "pending" });
//     };

//     if (!order.isPaid) {
//       // always set/reset options (prevents stale client-id)
//       load();
//     }
//   }, [errorPayPal, loadingPaPal, order, paypal, paypalDispatch]);

//   const createOrder = (data, actions) => {
//     // PayPal wants a string
//     const value = (Number(order?.totalPrice) || 0).toFixed(2);
//     return actions.order
//       .create({
//         purchase_units: [{ amount: { value } }],
//       })
//       .then((orderID) => orderID);
//   };

//   const onApprove = (data, actions) => {
//     return actions.order.capture().then(async (details) => {
//       try {
//         await payOrder({ orderId, details }).unwrap();
//         await refetch();
//         toast.success("Order is paid");
//       } catch (e) {
//         toast.error(e?.data?.message || e.message || "Failed to save payment");
//       }
//     });
//   };

//   const onError = (err) => {
//     console.error(err);
//     toast.error(err?.message || "PayPal error");
//   };

//   const deliverHandler = async () => {
//     try {
//       await deliverOrder(orderId).unwrap();
//       await refetch();
//     } catch (e) {
//       toast.error(e?.data?.message || "Failed to mark delivered");
//     }
//   };

//   if (isLoading) return <Loader />;
//   if (error) return <Messsage variant="danger">{error.data?.message || "Error"}</Messsage>;

//   return (
//     <div className="container flex flex-col ml-[10rem] md:flex-row">
//       <div className="md:w-2/3 pr-4">
//         <div className="border gray-300 mt-5 pb-4 mb-5">
//           {order.orderItems.length === 0 ? (
//             <Messsage>Order is empty</Messsage>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-[80%]">
//                 <thead className="border-b-2">
//                   <tr>
//                     <th className="p-2">Image</th>
//                     <th className="p-2">Product</th>
//                     <th className="p-2 text-center">Quantity</th>
//                     <th className="p-2">Unit Price</th>
//                     <th className="p-2">Total</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {order.orderItems.map((item, i) => (
//                     <tr key={i}>
//                       <td className="p-2">
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           className="w-16 h-16 object-cover"
//                         />
//                       </td>
//                       <td className="p-2">
//                         <Link to={`/product/${item.product}`}>{item.name}</Link>
//                       </td>
//                       <td className="p-2 text-center">{item.qty}</td>
//                       <td className="p-2 text-center">{Number(item.price).toFixed(2)}</td>
//                       <td className="p-2 text-center">
//                         $ {(item.qty * item.price).toFixed(2)}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="md:w-1/3">
//         <div className="mt-5 border-gray-300 pb-4 mb-4">
//           <h2 className="text-xl font-bold mb-2">Shipping</h2>
//           <p className="mb-4 mt-4">
//             <strong className="text-pink-500">Order:</strong> {order._id}
//           </p>
//           <p className="mb-4">
//             <strong className="text-pink-500">Name:</strong>{" "}
//               {order.user ? order.user.username : "Unknown User"}
//           </p>
//           <p className="mb-4">
//             <strong className="text-pink-500">Email:</strong>{" "}
//               {order.user ? order.user.email : "No Email"}
//           </p>
//           <p className="mb-4">
//             <strong className="text-pink-500">Address:</strong>{" "}
//             {order.shippingAddress.address}, {order.shippingAddress.city}{" "}
//             {order.shippingAddress.postalCode}, {order.shippingAddress.country}
//           </p>
//           <p className="mb-4">
//             <strong className="text-pink-500">Method:</strong> {order.paymentMethod}
//           </p>

//           {order.isPaid ? (
//             <Messsage variant="success">Paid on {order.paidAt}</Messsage>
//           ) : (
//             <Messsage variant="danger">Not paid</Messsage>
//           )}
//         </div>

//         <h2 className="text-xl font-bold mb-2 mt-[3rem]">Order Summary</h2>
//         <div className="flex justify-between mb-2">
//           <span>Items</span>
//           <span>$ {order.itemsPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Shipping</span>
//           <span>$ {order.shippingPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Tax</span>
//           <span>$ {order.taxPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Total</span>
//           <span>$ {order.totalPrice}</span>
//         </div>

//         {!order.isPaid && (
//           <div>
//             {loadingPay && <Loader />}
//             {isPending ? (
//               <Loader />
//             ) : (
//               <PayPalButtons
//                 createOrder={createOrder}
//                 onApprove={onApprove}
//                 onError={onError}
//                 style={{ layout: "vertical" }}
//               />
//             )}
//           </div>
//         )}

//         {loadingDeliver && <Loader />}
//         {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
//           <div>
//             <button
//               type="button"
//               className="bg-pink-500 text-white w-full py-2"
//               onClick={deliverHandler}
//             >
//               Mark As Delivered
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Order;




// import { useEffect } from "react";
// import { Link, useParams } from "react-router-dom";
// import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import Messsage from "../../components/Message";
// import Loader from "../../components/Loader";
// import {
//   useDeliverOrderMutation,
//   useGetOrderDetailsQuery,
//   useGetPaypalClientIdQuery,
//   usePayOrderMutation,
// } from "../../redux/api/orderApiSlice";

// const Order = () => {
//   const { id: orderId } = useParams();

//   const {
//     data: order,
//     refetch,
//     isLoading,
//     error,
//   } = useGetOrderDetailsQuery(orderId);

//   const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
//   const [deliverOrder, { isLoading: loadingDeliver }] =
//     useDeliverOrderMutation();
//   const { userInfo } = useSelector((state) => state.auth);

//   const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

//   const {
//     data: paypal,
//     isLoading: loadingPaPal,
//     error: errorPayPal,
//   } = useGetPaypalClientIdQuery();

//   useEffect(() => {
//     if (!errorPayPal && !loadingPaPal && paypal.clientId) {
//       const loadingPaPalScript = async () => {
//         paypalDispatch({
//           type: "resetOptions",
//           value: {
//             "client-id": paypal.clientId,
//             currency: "USD",
//           },
//         });
//         paypalDispatch({ type: "setLoadingStatus", value: "pending" });
//       };

//       if (order && !order.isPaid) {
//         if (!window.paypal) {
//           loadingPaPalScript();
//         }
//       }
//     }
//   }, [errorPayPal, loadingPaPal, order, paypal, paypalDispatch]);

//   function onApprove(data, actions) {
//     return actions.order.capture().then(async function (details) {
//       try {
//         await payOrder({ orderId, details });
//         refetch();
//         toast.success("Order is paid");
//       } catch (error) {
//         toast.error(error?.data?.message || error.message);
//       }
//     });
//   }

//   function createOrder(data, actions) {
//     return actions.order
//       .create({
//         purchase_units: [{ amount: { value: order.totalPrice } }],
//       })
//       .then((orderID) => {
//         return orderID;
//       });
//   }

//   function onError(err) {
//     toast.error(err.message);
//   }

//   const deliverHandler = async () => {
//     await deliverOrder(orderId);
//     refetch();
//   };

//   return isLoading ? (
//     <Loader />
//   ) : error ? (
//     <Messsage variant="danger">{error.data.message}</Messsage>
//   ) : (
//     <div className="container flex flex-col ml-[10rem] md:flex-row">
//       <div className="md:w-2/3 pr-4">
//         <div className="border gray-300 mt-5 pb-4 mb-5">
//           {order.orderItems.length === 0 ? (
//             <Messsage>Order is empty</Messsage>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-[80%]">
//                 <thead className="border-b-2">
//                   <tr>
//                     <th className="p-2">Image</th>
//                     <th className="p-2">Product</th>
//                     <th className="p-2 text-center">Quantity</th>
//                     <th className="p-2">Unit Price</th>
//                     <th className="p-2">Total</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {order.orderItems.map((item, index) => (
//                     <tr key={index}>
//                       <td className="p-2">
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           className="w-16 h-16 object-cover"
//                         />
//                       </td>

//                       <td className="p-2">
//                         <Link to={`/product/${item.product}`}>{item.name}</Link>
//                       </td>

//                       <td className="p-2 text-center">{item.qty}</td>
//                       <td className="p-2 text-center">{item.price}</td>
//                       <td className="p-2 text-center">
//                         $ {(item.qty * item.price).toFixed(2)}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="md:w-1/3">
//         <div className="mt-5 border-gray-300 pb-4 mb-4">
//           <h2 className="text-xl font-bold mb-2">Shipping</h2>
//           <p className="mb-4 mt-4">
//             <strong className="text-pink-500">Order:</strong> {order._id}
//           </p>

//           <p className="mb-4">
//             <strong className="text-pink-500">Name:</strong>{" "}
//             {order.user.username}
//           </p>

//           <p className="mb-4">
//             <strong className="text-pink-500">Email:</strong> {order.user.email}
//           </p>

//           <p className="mb-4">
//             <strong className="text-pink-500">Address:</strong>{" "}
//             {order.shippingAddress.address}, {order.shippingAddress.city}{" "}
//             {order.shippingAddress.postalCode}, {order.shippingAddress.country}
//           </p>

//           <p className="mb-4">
//             <strong className="text-pink-500">Method:</strong>{" "}
//             {order.paymentMethod}
//           </p>

//           {order.isPaid ? (
//             <Messsage variant="success">Paid on {order.paidAt}</Messsage>
//           ) : (
//             <Messsage variant="danger">Not paid</Messsage>
//           )}
//         </div>

//         <h2 className="text-xl font-bold mb-2 mt-[3rem]">Order Summary</h2>
//         <div className="flex justify-between mb-2">
//           <span>Items</span>
//           <span>$ {order.itemsPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Shipping</span>
//           <span>$ {order.shippingPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Tax</span>
//           <span>$ {order.taxPrice}</span>
//         </div>
//         <div className="flex justify-between mb-2">
//           <span>Total</span>
//           <span>$ {order.totalPrice}</span>
//         </div>

//         {!order.isPaid && (
//           <div>
//             {loadingPay && <Loader />}{" "}
//             {isPending ? (
//               <Loader />
//             ) : (
//               <div>
//                 <div>
//                   <PayPalButtons
//                     createOrder={createOrder}
//                     onApprove={onApprove}
//                     onError={onError}
//                   ></PayPalButtons>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {loadingDeliver && <Loader />}
//         {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
//           <div>
//             <button
//               type="button"
//               className="bg-pink-500 text-white w-full py-2"
//               onClick={deliverHandler}
//             >
//               Mark As Delivered
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Order;
