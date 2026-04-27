import React, { useState, useEffect } from "react";
import Admin from "./Admin";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // 🟢 BOOKINGS
  const [bookings, setBookings] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agency, setAgency] = useState("");
  const [route, setRoute] = useState("");

  // 🟢 PRICE FUNCTION
  const getPrice = (route) => {
    switch (route) {
      case "Kigali → Musanze":
      case "Musanze → Kigali":
        return 3000;

      case "Kigali → Huye":
      case "Huye → Kigali":
        return 2500;

      case "Kigali → Rubavu":
      case "Rubavu → Kigali":
        return 4000;

      default:
        return 0;
    }
  };

  // 🟢 AGENCIES
  const agencies = [
    {
      name: "Volcano Express",
      routes: ["Kigali → Musanze", "Musanze → Kigali"],
    },
    {
      name: "Omega Express",
      routes: ["Kigali → Huye", "Huye → Kigali"],
    },
    {
      name: "Kivu Belt",
      routes: ["Kigali → Rubavu", "Rubavu → Kigali"],
    },
  ];

  // 🟢 LOAD BOOKINGS
  const fetchBookings = async () => {
    const res = await fetch("http://localhost:5000/bookings");
    const data = await res.json();
    setBookings(data);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // 🟢 LOGIN
  const handleLogin = () => {
    const user = username.trim();
    const pass = password.trim();

    if (user === "faustin" && pass === "1234") {
      setLoggedIn(true);
    } else {
      alert("Wrong username or password");
    }
  };

  // 🟢 BOOK NOW (WITH PRICE)
  const handleBook = async () => {
    const newBooking = {
      name,
      phone,
      agency,
      route,
      price: getPrice(route),
      paymentStatus: "Pending",
    };

    try {
      await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBooking),
      });

      alert("Booking saved!");
      fetchBookings();
    } catch (error) {
      console.log("Error:", error);
    }
  };

  // 🟢 PAY NOW
  const handlePayNow = async (id) => {
    const res = await fetch(`http://localhost:5000/bookings/pay/${id}`, {
      method: "PUT",
    });

    const data = await res.json();
    alert(data.message);

    fetchBookings();
  };

  // 🟢 ADMIN VIEW
  if (loggedIn) {
    return <Admin />;
  }

  // 🟢 USER PAGE
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🚌 Rwanda Bus Booking</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />

      <select value={agency} onChange={(e) => setAgency(e.target.value)}>
        <option value="">Select Agency</option>
        {agencies.map((a, i) => (
          <option key={i} value={a.name}>
            {a.name}
          </option>
        ))}
      </select>

      <br /><br />

      <select value={route} onChange={(e) => setRoute(e.target.value)}>
        <option value="">Select Route</option>

        {agencies
          .find((a) => a.name === agency)
          ?.routes.map((r, i) => (
            <option key={i} value={r}>
              {r}
            </option>
          ))}
      </select>

      <br /><br />

      <button onClick={handleBook}>
        Book Now
      </button>

      <hr />

      <h3>My Bookings</h3>

      {bookings.map((b, index) => (
        <div key={index} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>Name:</b> {b.name}</p>
          <p><b>Phone:</b> {b.phone}</p>
          <p><b>Route:</b> {b.route}</p>
          <p><b>Price:</b> {b.price} RWF</p>

          <p>
            <b>Payment Status:</b>{" "}
            <span style={{ color: b.paymentStatus === "Paid" ? "green" : "red" }}>
              {b.paymentStatus}
            </span>
          </p>

          {/* ✅ FIXED BUTTON (works for old + new data) */}
          {b.paymentStatus !== "Paid" && (
            <button onClick={() => handlePayNow(b._id)}>
              Pay Now
            </button>
          )}
        </div>
      ))}

      <hr />

      <h3>Admin Login</h3>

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

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default App;