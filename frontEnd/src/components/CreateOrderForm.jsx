import { useState } from "react";
import axios from "axios";

export default function CreateOrderForm({ refresh }) {
  const [form, setForm] = useState({
    orderId: "",
    productName: "",
    quantity: 1,
  });

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/orders", form);
    alert("Order Created Successfully!");
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <div className="row g-3">

        <div className="col-md-4">
          <label className="form-label">Order ID</label>
          <input
            className="form-control"
            placeholder="Enter Order ID"
            onChange={(e) => setForm({ ...form, orderId: e.target.value })}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Product Name</label>
          <input
            className="form-control"
            placeholder="Enter Product Name"
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            className="form-control"
            placeholder="Qty"
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
        </div>

        <div className="col-md-2 d-flex align-items-end">
          <button className="btn btn-primary w-100">Create</button>
        </div>

      </div>
    </form>
  );
}
