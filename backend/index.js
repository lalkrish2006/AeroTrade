require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { HoldingsModel } = require("./Models/HoldingsModel");
const { PositionsModel } = require("./Models/PositionsModel");
const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const bodyParser = require("body-parser");
const cors = require("cors");
const { OrdersModel } = require("./Models/OrdersModel");
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoute");
const { authMiddleware } = require("./Middlewares/AuthMiddleware");

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

app.use(cookieParser());

app.use(express.json());

app.use("/", authRoute);

// app.get("/addHoldings", async (req, res) => {
//   let temHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];
//   temHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//     });
//     newHolding.save();
//   });
//   res.send("Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let addPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//     {
//       product: "MIS",
//       name: "TCS",
//       qty: 5,
//       avg: 3450.0,
//       price: 3525.4,
//       net: "+2.18%",
//       day: "+0.75%",
//       isLoss: false,
//     },
//     {
//       product: "CNC",
//       name: "INFY",
//       qty: 10,
//       avg: 1498.5,
//       price: 1462.3,
//       net: "-2.41%",
//       day: "-0.80%",
//       isLoss: true,
//     },
//     {
//       product: "MIS",
//       name: "HDFCBANK",
//       qty: 3,
//       avg: 1650.0,
//       price: 1689.25,
//       net: "+2.38%",
//       day: "+1.15%",
//       isLoss: false,
//     },
//     {
//       product: "CNC",
//       name: "RELIANCE",
//       qty: 4,
//       avg: 2750.0,
//       price: 2812.7,
//       net: "+2.28%",
//       day: "+0.95%",
//       isLoss: false,
//     },
//     {
//       product: "MIS",
//       name: "SBIN",
//       qty: 15,
//       avg: 620.4,
//       price: 605.2,
//       net: "-2.45%",
//       day: "-0.60%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "ITC",
//       qty: 20,
//       avg: 420.15,
//       price: 435.8,
//       net: "+3.72%",
//       day: "+0.90%",
//       isLoss: false,
//     },
//     {
//       product: "MIS",
//       name: "ADANIPORTS",
//       qty: 6,
//       avg: 890.0,
//       price: 865.3,
//       net: "-2.78%",
//       day: "-1.10%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "LT",
//       qty: 2,
//       avg: 3550.0,
//       price: 3625.6,
//       net: "+2.13%",
//       day: "+0.55%",
//       isLoss: false,
//     },
//   ];
//   addPositions.forEach((item) => {
//     let Position = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.age,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });
//     Position.save();
//   });
//   res.send("Done!");
// });

app.listen(PORT, () => {
  console.log("App Started!");
 mongoose.connect(uri)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.error(err));
});

app.get("/allHoldings", authMiddleware, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", authMiddleware, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", authMiddleware, async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });
  newOrder.save();
  res.send("Order Saved!");
});

app.get("/allOrders", authMiddleware, async (req, res) => {
  let allOrders = await OrdersModel.find({});
  res.json(allOrders);
});