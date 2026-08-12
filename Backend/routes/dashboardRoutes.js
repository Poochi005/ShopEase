const express = require("express");
const db = require("../config/db");

const router = express.Router();

// ==========================================
// ADMIN DASHBOARD
// ==========================================

router.get("/", async(req, res) => {

    try {

        // ==========================================
        // GET COUNTS
        // ==========================================

        const [
            [productCount],
            [orderCount],
            [userCount],
            [recentOrders]
        ] = await Promise.all([

            db.execute(`
                SELECT COUNT(*) AS count
                FROM products2
            `),

            db.execute(`
                SELECT COUNT(*) AS count
                FROM orders1
            `),

            db.execute(`
                SELECT COUNT(*) AS count
                FROM users2
            `),

            db.execute(`
                SELECT
                    id,
                    username,
                    email,
                    address,
                    total,
                    status,
                    created_at
                FROM orders1
                ORDER BY id DESC
                LIMIT 5
            `)

        ]);


        // ==========================================
        // RESPONSE
        // ==========================================

        res.json({

            success: true,

            counts: {

                products: Number(productCount[0].count),

                orders: Number(orderCount[0].count),

                users: Number(userCount[0].count)

            },

            recentOrders: recentOrders

        });

    } catch (error) {

        console.error(
            "DASHBOARD ERROR:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Failed to load dashboard"

        });

    }

});


// ==========================================
// EXPORT
// ==========================================

module.exports = router;