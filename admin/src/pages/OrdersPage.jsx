import { useEffect, useState } from "react";
import api from "../api/api";
import { formatPrice } from "../utils/currency";

const ORDER_STATUSES = ["pending", "confirmed", "packed", "on_the_way", "delivered", "cancelled"];

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const { data } = await api.get("/orders");
    setOrders(data);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/orders/${id}/status`, { status });
    await load();
  };

  return (
    <div className="admin-page">
      <h2>Orders</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Address</th>
              <th>Items</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>#{order._id.slice(-6)}</td>
                <td>
                  {order.user?.name}
                  <br />
                  {order.user?.email}
                </td>
                <td>{formatPrice(order.totalPrice)}</td>
                <td>
                  <select value={order.status} onChange={(event) => updateStatus(order._id, event.target.value)}>
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  {order.deliveryAddress.city}, {order.deliveryAddress.street} {order.deliveryAddress.house}
                  <br />
                  Delivery: {formatPrice(order.deliveryFee || 0)}
                  <br />
                  Distance: {(order.deliveryDistanceKm || 0).toFixed(2)} km
                </td>
                <td>
                  {order.items.map((item) => (
                    <div key={item.product}>
                      {item.name.en} x {item.qty}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
