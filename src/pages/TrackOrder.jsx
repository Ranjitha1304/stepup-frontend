// // src/pages/TrackOrder.jsx
// import React, { useEffect, useState } from "react";
// import api from "../api";

// export default function TrackOrder() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await api.get("track-orders/");
//         setOrders(res.data || []);
//       } catch (err) {
//         console.error("Failed to fetch track orders", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOrders();
//   }, []);

//   if (loading) return <div style={{textAlign:'center', marginTop:40}}>Loading...</div>;
//   if (!orders.length) return <div style={{textAlign:'center', marginTop:40}}>No current orders.</div>;

//   return (
//     <div style={{padding:24}}>
//       <h2>Track Orders</h2>
//       {orders.map((o) => (
//         <div key={o.id} style={{border:'1px solid #eee', padding:16, marginTop:12}}>
//           <div style={{display:'flex', justifyContent:'space-between'}}>
//             <div>
//               <div style={{fontWeight:700}}>{o.order_number}</div>
//               <div style={{color:'#666', fontSize:13}}>Status: {o.status}</div>
//             </div>
//             <div style={{fontWeight:700}}>₹ {parseFloat(o.total_price).toFixed(2)}</div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
