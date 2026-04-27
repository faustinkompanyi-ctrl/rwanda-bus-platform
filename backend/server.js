const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Booking = require("./models/Booking");
const Route = require("./models/Route");
const Bus = require("./models/Bus");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/rwanda-bus")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ================= BOOKINGS =================
app.get("/bookings", async (req, res) => {
  const data = await Booking.find();
  res.json(data);
});

app.post("/bookings", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json(booking);
});

app.put("/bookings/pay/:id", async (req, res) => {
  const updated = await Booking.findByIdAndUpdate(
    req.params.id,
    { paymentStatus: "Paid" },
    { new: true }
  );

  res.json(updated);
});

// ================= ROUTES =================
app.get("/routes", async (req, res) => {
  const routes = await Route.find();
  res.json(routes);
});

app.post("/routes", async (req, res) => {
  const route = new Route(req.body);
  await route.save();
  res.json(route);
});

app.delete("/routes/:id", async (req, res) => {
  await Route.findByIdAndDelete(req.params.id);
  res.json({ message: "Route deleted" });
});

// ================= BUSES =================
app.get("/buses", async (req, res) => {
  const buses = await Bus.find();
  res.json(buses);
});

app.post("/buses", async (req, res) => {
  const bus = new Bus(req.body);
  await bus.save();
  res.json(bus);
});

app.delete("/buses/:id", async (req, res) => {
  await Bus.findByIdAndDelete(req.params.id);
  res.json({ message: "Bus deleted" });
});

// ================= START =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});