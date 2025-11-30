import axios from "axios";
import {
  forwardRef,
  useEffect,
  useState,
  useImperativeHandle,
} from "react";

const OrderList = forwardRef((props, ref) => {
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    const res = await axios.get("http://localhost:5000/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/orders/${id}/status`, { status });
    loadData();
  };

  useImperativeHandle(ref, () => ({ loadData }));

  useEffect(() => {
    loadData();
  }, []);

  return (
    <table className="table table-hover table-bordered text-center">
      <thead className="table-dark">
        <tr>
          <th>Order ID</th>
          <th>Product</th>
          <th>Qty</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {orders.map((o) => (
          <tr key={o.orderId}>
            <td>{o.orderId}</td>
            <td>{o.productName}</td>
            <td>{o.quantity}</td>
            <td>
              <span
                className={`badge ${
                  o.status === "Completed"
                    ? "bg-success"
                    : o.status === "Processing"
                    ? "bg-warning text-dark"
                    : "bg-secondary"
                }`}
              >
                {o.status}
              </span>
            </td>
            <td>
              <select
                className="form-select"
                style={{ width: "150px", margin: "auto" }}
                value={o.status}
                onChange={(e) => updateStatus(o.orderId, e.target.value)}
              >
                <option>Pending</option>
                <option>Processing</option>
                <option>Completed</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});

export default OrderList;
