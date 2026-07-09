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
        const allHoldings = await HoldingsModel.find({});
        res.json(allHoldings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/allPositions", authMiddleware, async (req, res) => {
    try {
        const allPositions = await PositionsModel.find({});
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
        });

        await newOrder.save();

        res.send("Order Saved!");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/allOrders", authMiddleware, async (req, res) => {
    try {
        const allOrders = await OrdersModel.find({});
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