import { useRef } from "react";
import OrderList from "./components/OrderList";
import CreateOrderForm from "./components/CreateOrderForm";

function App() {
  const listRef = useRef(null);

  return (
    <>    <div className="d-flex justify-content-center align-items-start" style={{ minHeight: "100vh" }}>
  <div className="container" >
    
    <header
  className="py-4 mb-4 text-center text-white"
  style={{
    background: "linear-gradient(90deg, #007bff, #00c6ff)",
    borderRadius: "0 0 12px 12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  }}
>
  <h2 className="fw-bold m-0">Production Order Dashboard</h2>
  <p className="m-0">Track, Manage & Monitor Orders Efficiently</p>
</header>


    <div className="card shadow-sm p-4 mb-4">
      <h5 className="mb-3 text-center">Create New Order</h5>
      <CreateOrderForm refresh={() => listRef.current.loadData()} />
    </div>

    <div className="card shadow-sm p-4">
      <h5 className="mb-3 text-center">All Orders</h5>
      <OrderList ref={listRef} />
    </div>

  </div>
</div>

</>
  );
}

export default App;
