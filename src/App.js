import React, { useState } from "react";

function App() {
  const [role, setRole] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null);

  const [inventory, setInventory] = useState({
    base: 50,
    sauce: 50,
    cheese: 50,
    veggies: 100
  });

  const [pizza, setPizza] = useState({
    base: "",
    sauce: "",
    cheese: "",
    veggies: []
  });

  const bases = ["Thin Crust", "Thick Crust", "Cheese Burst", "Wheat", "Gluten Free"];
  const sauces = ["Tomato", "BBQ", "Pesto", "Alfredo", "Spicy"];
  const cheeses = ["Mozzarella", "Cheddar", "Parmesan", "Gouda", "Vegan"];
  const veggies = ["Onion", "Capsicum", "Olives", "Mushroom", "Corn"];

  const login = (selectedRole) => {
    setRole(selectedRole);
    setLoggedIn(true);
  };

  const placeOrder = () => {
    setOrderStatus("Order Received");
    setInventory({
      base: inventory.base - 1,
      sauce: inventory.sauce - 1,
      cheese: inventory.cheese - 1,
      veggies: inventory.veggies - pizza.veggies.length
    });
  };

  const updateStatus = (status) => {
    setOrderStatus(status);
  };

  const logout = () => {
    setLoggedIn(false);
    setRole(null);
  };

  if (!loggedIn) {
    return (
      <div style={styles.center}>
        <div style={styles.card}>
          <h2>🍕 Pizza Admin & User Portal</h2>
          <button style={styles.primaryBtn} onClick={() => login("user")}>
            User Login
          </button>
          <button style={styles.secondaryBtn} onClick={() => login("admin")}>
            Admin Login
          </button>
        </div>
      </div>
    );
  }

  if (role === "admin") {
    return (
      <div style={styles.dashboard}>
        <h2>🛠 Admin Dashboard</h2>

        <div style={styles.grid}>
          <div style={styles.card}>
            <h3>Inventory</h3>
            <p>Base: {inventory.base}</p>
            <p>Sauce: {inventory.sauce}</p>
            <p>Cheese: {inventory.cheese}</p>
            <p>Veggies: {inventory.veggies}</p>

            {inventory.base < 20 && (
              <p style={styles.alert}>⚠ Stock below threshold!</p>
            )}
          </div>

          <div style={styles.card}>
            <h3>Order Control</h3>
            <p>Status:</p>
            <span style={styles.statusBadge(orderStatus)}>
              {orderStatus || "No Orders Yet"}
            </span>

            {orderStatus && (
              <>
                <button
                  style={styles.primaryBtn}
                  onClick={() => updateStatus("In Kitchen")}
                >
                  In Kitchen
                </button>
                <button
                  style={styles.primaryBtn}
                  onClick={() => updateStatus("Sent to Delivery")}
                >
                  Sent to Delivery
                </button>
              </>
            )}
          </div>
        </div>

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div style={styles.dashboard}>
      <h2>🍕 Build Your Custom Pizza</h2>

      <div style={styles.card}>
        <select onChange={(e) => setPizza({ ...pizza, base: e.target.value })}>
          <option>Select Base</option>
          {bases.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>

        <select onChange={(e) => setPizza({ ...pizza, sauce: e.target.value })}>
          <option>Select Sauce</option>
          {sauces.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select onChange={(e) => setPizza({ ...pizza, cheese: e.target.value })}>
          <option>Select Cheese</option>
          {cheeses.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <h4>Choose Veggies</h4>
        {veggies.map((v) => (
          <label key={v} style={styles.checkbox}>
            <input
              type="checkbox"
              onChange={(e) => {
                if (e.target.checked) {
                  setPizza({ ...pizza, veggies: [...pizza.veggies, v] });
                }
              }}
            />
            {v}
          </label>
        ))}

        <button style={styles.primaryBtn} onClick={placeOrder}>
          💳 Pay & Place Order (Test Mode)
        </button>

        {orderStatus && (
          <div>
            <h4>Order Status</h4>
            <span style={styles.statusBadge(orderStatus)}>
              {orderStatus}
            </span>
          </div>
        )}
      </div>

      <button style={styles.logoutBtn} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  center: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg,#ff9966,#ff5e62)"
  },
  dashboard: {
    textAlign: "center",
    padding: "40px",
    background: "#f5f5f5",
    minHeight: "100vh"
  },
  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    margin: "20px auto",
    maxWidth: "400px"
  },
  primaryBtn: {
    background: "#ff5e62",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    margin: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  secondaryBtn: {
    background: "#333",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    margin: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  logoutBtn: {
    marginTop: "20px",
    padding: "8px 15px",
    borderRadius: "6px",
    border: "none",
    background: "#999",
    color: "#fff",
    cursor: "pointer"
  },
  alert: {
    color: "red",
    fontWeight: "bold"
  },
  checkbox: {
    display: "block",
    margin: "5px"
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },
  statusBadge: (status) => ({
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "20px",
    background:
      status === "Sent to Delivery"
        ? "green"
        : status === "In Kitchen"
        ? "orange"
        : "#555",
    color: "#fff",
    margin: "10px 0"
  })
};

export default App;