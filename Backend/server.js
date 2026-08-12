// ==========================================
// SHOP EASE - BACKEND SERVER
// ==========================================

require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ==========================================
// STATIC UPLOADS
// ==========================================
//
// Product images inside:
//
// Backend/uploads/
//
// Example:
//
// Backend/uploads/face-serum.jpg
//
// Browser:
//
// http://localhost:5000/uploads/face-serum.jpg
//

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);


// ==========================================
// HOME / API TEST
// ==========================================

app.get("/", (req, res) => {

    res.json({

        message: "ShopEase API is running",

        version: "1.0.0",

        status: "success"

    });

});


// ==========================================
// AUTH API
// ==========================================

app.use(
    "/api/auth",
    authRoutes
);


// ==========================================
// PRODUCTS API
// ==========================================

app.use(
    "/api/products",
    productRoutes
);


// ==========================================
// ORDERS API
// ==========================================

app.use(
    "/api/orders",
    orderRoutes
);


// ==========================================
// ADMIN DASHBOARD API
// ==========================================

app.use(
    "/api/dashboard",
    dashboardRoutes
);


// ==========================================
// 404 API
// ==========================================

app.use((req, res) => {

    res.status(404).json({

        message: "API route not found",

        path: req.originalUrl

    });

});


// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {

    console.error(
        "================================="
    );

    console.error(
        "SERVER ERROR:"
    );

    console.error(
        err
    );

    console.error(
        "================================="
    );

    res.status(
        err.status || 500
    ).json({

        message: err.message ||
            "Internal server error"

    });

});


// ==========================================
// SERVER
// ==========================================

const PORT =
    process.env.PORT || 5000;


app.listen(
    PORT,
    () => {

        console.log(
            "================================="
        );

        console.log(
            "ShopEase Backend Server"
        );

        console.log(
            "================================="
        );

        console.log(
            `API: http://localhost:${PORT}`
        );

        console.log(
            `Uploads: http://localhost:${PORT}/uploads/`
        );

        console.log(
            "DB User:",
            process.env.DB_USER
        );

        console.log(
            "DB Name:",
            process.env.DB_NAME
        );

        console.log(
            "Dashboard API:",
            `http://localhost:${PORT}/api/dashboard`
        );

        console.log(
            "Server Status: RUNNING"
        );

        console.log(
            "================================="
        );

    }
);