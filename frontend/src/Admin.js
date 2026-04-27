import React, { useState, useEffect } from "react";

function Admin() {
  // 🟢 LOGIN STATE
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // 🟢 BOOKINGS STATE
  const [bookings, setBookings] = useState([]);

  // 🟢 BUSES STATE (NEW FEATURE)
  const [buses, setBuses] = useState([]);
  const [form, setForm] = useState({
    route: "",
    price: "",
    busName: "",
    plateNumber: "",
  });
  const [editId, setEditId] = useState(null);

  // 🟢 LOGIN FUNCTION
  const handleLogin = async () => {
    if (username === "faustin" && password === "1234") {
      setLoggedIn(true);

      try {
        const res = await fetch("http://localhost:5000/bookings");
        const data = await res.json();

        const safeData = data.map((b) => ({
          ...b,
          paymentStatus: b.paymentStatus || "Pending Payment",
        }));

        setBookings(safeData);

        // load buses too
        fetchBuses();
      } catch (error) {
        console.log("Error fetching bookings:", error);
      }
    } else {
      alert("Wrong username or password");
    }
  };

  // 🟢 LOGOUT
  const handleLogout = () => {
    setLoggedIn(false);
    setUsername("");
    setPassword("");
    setBookings([]);
    setBuses([]);
  };

  // 🟢 MARK AS PAID
  const markAsPaid = async (id) => {
    try {
      await fetch(`http://localhost:5000/bookings/${id}/pay`, {
        method: "PUT",
      });

      const res = await fetch("http://localhost:5000/bookings");
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.log("Error updating payment:", error);
    }
  };

  // =========================
  // 🟢 BUS MANAGEMENT START
  // =========================

  const fetchBuses = async () => {
    const res = await fetch("http://localhost:5000/buses");
    const data = await res.json();
    setBuses(data);
  };

  const saveBus = async () => {
    if (editId) {
      await fetch(`http://localhost:5000/buses/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("http://localhost:5000/buses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({ route: "", price: "", busName: "", plateNumber: "" });
    setEditId(null);
    fetchBuses();
  };

  const deleteBus = async (id) => {
    await fetch(`http://localhost:5000/buses/${id}`, {
      method: "DELETE",
    });

    fetchBuses();
  };

  const editBus = (b) => {
    setForm(b);
    setEditId(b._id);
  };

  // =========================
  // 🟢 LOGIN SCREEN
  // =========================

  if (!loggedIn) {
    return (
      <div style={{ padding: 20 }}>
        <h2>🛠 Admin Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  // =========================
  // 🟢 DASHBOARD
  // =========================

  return (
    <div style={{ padding: 20 }}>
      <h2>🛠 Admin Dashboard</h2>

      <button onClick={handleLogout}>Logout</button>

      <p>Total bookings: {bookings.length}</p>

      {/* ================= BUSES SECTION ================= */}
      <h2>🚍 Manage Buses</h2>

      <input
        placeholder="Route"
        value={form.route}
        onChange={(e) => setForm({ ...form, route: e.target.value })}
      />

      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input
        placeholder="Bus Name"
        value={form.busName}
        onChange={(e) => setForm({ ...form, busName: e.target.value })}
      />

      <input
        placeholder="Plate Number"
        value={form.plateNumber}
        onChange={(e) => setForm({ ...form, plateNumber: e.target.value })}
      />

      <button onClick={saveBus}>
        {editId ? "Update Bus" : "Add Bus"}
      </button>

      {/* BUS LIST */}
      {buses.map((b) => (
        <div
          key={b._id}
          style={{ border: "1px solid gray", margin: 10, padding: 10 }}
        >
          <p>Route: {b.route}</p>
          <p>Price: {b.price}</p>
          <p>Bus: {b.busName}</p>
          <p>Plate: {b.plateNumber}</p>

          <button onClick={() => editBus(b)}>Edit</button>
          <button onClick={() => deleteBus(b._id)}>Delete</button>
        </div>
      ))}

      {/* ================= BOOKINGS SECTION ================= */}
      <h2>📦 Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b) => (
          <div
            key={b._id}
            style={{ border: "1px solid black", margin: 10, padding: 10 }}
          >
            <p><b>Name:</b> {b.name}</p>
            <p><b>Phone:</b> {b.phone}</p>
            <p><b>Route:</b> {b.route}</p>
            <p><b>Payment:</b> {b.paymentStatus}</p>

            <button onClick={() => markAsPaid(b._id)}>
              Mark as Paid
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;