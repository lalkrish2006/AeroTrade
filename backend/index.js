require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./Models/HoldingsModel");
const { PositionsModel } = require("./Models/PositionsModel");
const { OrdersModel } = require("./Models/OrdersModel");

const authRoute = require("./Routes/AuthRoute");
const { authMiddleware } = require("./Middlewares/AuthMiddleware");


const app = express();

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;


// Middleware
app.use(
    cors({
        origin: true,
        credentials: true,
    })
);

app.use(cookieParser());
app.use(express.json());


// Authentication routes
app.use("/", authRoute);


// API Routes

app.get("/allHoldings", authMiddleware, async (req, res) => {
    try {
        let allHoldings = await HoldingsModel.find({ user: req.user._id });
        if (allHoldings.length === 0) {
            // Lazy seed holdings for this specific user
            const defaultHoldings = [
                { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%", user: req.user._id },
                { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%", user: req.user._id },
                { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%", user: req.user._id },
                { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%", user: req.user._id },
                { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%", user: req.user._id },
                { name: "KPITTECH", qty: 5, avg: 250.3, price: 266.45, net: "+6.45%", day: "+3.54%", user: req.user._id },
                { name: "M&M", qty: 2, avg: 809.9, price: 779.8, net: "-3.72%", day: "-0.01%", user: req.user._id },
                { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%", user: req.user._id },
                { name: "SBIN", qty: 4, avg: 324.35, price: 430.2, net: "+32.63%", day: "-0.34%", user: req.user._id },
                { name: "SGBMAY29", qty: 2, avg: 4727.0, price: 4719.0, net: "-0.17%", day: "+0.15%", user: req.user._id },
                { name: "TATAPOWER", qty: 5, avg: 104.2, price: 124.15, net: "+19.15%", day: "-0.24%", user: req.user._id },
                { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%", user: req.user._id },
                { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%", user: req.user._id }
            ];
            await HoldingsModel.insertMany(defaultHoldings);
            allHoldings = await HoldingsModel.find({ user: req.user._id });
        }
        res.json(allHoldings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/allPositions", authMiddleware, async (req, res) => {
    try {
        let allPositions = await PositionsModel.find({ user: req.user._id });
        if (allPositions.length === 0) {
            // Lazy seed positions for this specific user
            const defaultPositions = [
                { product: "CNC", name: "EVEREADY", qty: 2, avg: 316.27, price: 312.35, net: "+0.58%", day: "-1.24%", isLoss: true, user: req.user._id },
                { product: "CNC", name: "JUBLFOOD", qty: 1, avg: 3124.75, price: 3082.65, net: "+10.04%", day: "-1.35%", isLoss: true, user: req.user._id },
                { product: "MIS", name: "TCS", qty: 5, avg: 3450.00, price: 3525.40, net: "+2.18%", day: "+0.75%", isLoss: false, user: req.user._id },
                { product: "CNC", name: "INFY", qty: 10, avg: 1498.50, price: 1462.30, net: "-2.41%", day: "-0.80%", isLoss: true, user: req.user._id },
                { product: "MIS", name: "HDFCBANK", qty: 3, avg: 1650.00, price: 1689.25, net: "+2.38%", day: "+1.15%", isLoss: false, user: req.user._id },
                { product: "CNC", name: "RELIANCE", qty: 4, avg: 2750.00, price: 2812.70, net: "+2.28%", day: "+0.95%", isLoss: false, user: req.user._id },
                { product: "MIS", name: "SBIN", qty: 15, avg: 620.40, price: 605.20, net: "-2.45%", day: "-0.60%", isLoss: true, user: req.user._id },
                { product: "CNC", name: "ITC", qty: 20, avg: 420.15, price: 435.80, net: "+3.72%", day: "+0.90%", isLoss: false, user: req.user._id },
                { product: "MIS", name: "ADANIPORTS", qty: 6, avg: 890.00, price: 865.30, net: "-2.78%", day: "-1.10%", isLoss: true, user: req.user._id },
                { product: "CNC", name: "LT", qty: 2, avg: 3550.00, price: 3625.60, net: "+2.13%", day: "+0.55%", isLoss: false, user: req.user._id }
            ];
            await PositionsModel.insertMany(defaultPositions);
            allPositions = await PositionsModel.find({ user: req.user._id });
        }
        res.json(allPositions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/newOrder", authMiddleware, async (req, res) => {
    try {
        const newOrder = new OrdersModel({
            name: req.body.name,
            qty: req.body.qty,
            price: req.body.price,
            mode: req.body.mode,
            user: req.user._id,
        });

        await newOrder.save();

        res.send("Order Saved!");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/allOrders", authMiddleware, async (req, res) => {
    try {
        const allOrders = await OrdersModel.find({ user: req.user._id });
        res.json(allOrders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Dashboard static files
app.use(
    "/dashboard",
    express.static(
        path.join(__dirname, "../dashboard/build"),
        { index: false }
    )
);


// Dashboard entry page and SPA fallback
app.get(/\/dashboard($|\/.*)/, authMiddleware, (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "../dashboard/build/index.html"
        )
    );
});

app.use(
    express.static(
        path.join(__dirname, "../frontend/build")
    )
);

app.get(/.*/, (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "../frontend/build/index.html"
        )
    );
});


mongoose.connect(uri)
.then(() => {

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});