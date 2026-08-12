const express = require("express");
const db = require("../config/db");

const router = express.Router();


// ==========================================
// PLACE ORDER
// POST /api/orders
// ==========================================

router.post("/", async(req, res) => {

    let connection;

    try {

        const {
            username,
            email,
            address,
            total,
            items
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!username ||
            !email ||
            !address ||
            total === undefined ||
            total === null ||
            !Array.isArray(items) ||
            items.length === 0
        ) {

            return res.status(400).json({
                success: false,
                message: "Customer details and cart items are required"
            });

        }


        // ==========================================
        // DATABASE CONNECTION
        // ==========================================

        connection =
            await db.getConnection();


        // ==========================================
        // START TRANSACTION
        // ==========================================

        await connection.beginTransaction();


        // ==========================================
        // INSERT ORDER
        // ==========================================

        const [orderResult] =
        await connection.execute(

            `
                INSERT INTO orders1
                (
                    username,
                    email,
                    address,
                    total,
                    status
                )
                VALUES (?, ?, ?, ?, ?)
                `,

            [
                username,
                email,
                address,
                Number(total),
                "Pending"
            ]

        );


        const orderId =
            orderResult.insertId;


        // ==========================================
        // INSERT ORDER ITEMS
        // ==========================================

        for (const item of items) {

            if (!item.id ||
                !item.name ||
                item.price === undefined ||
                !item.quantity
            ) {

                throw new Error(
                    "Invalid product information"
                );

            }


            await connection.execute(

                `
                INSERT INTO order_items2
                (
                    order_id,
                    product_id,
                    product_name,
                    price,
                    quantity
                )
                VALUES (?, ?, ?, ?, ?)
                `,

                [
                    orderId,
                    item.id,
                    item.name,
                    Number(item.price),
                    Number(item.quantity)
                ]

            );

        }


        // ==========================================
        // COMMIT
        // ==========================================

        await connection.commit();


        // ==========================================
        // SUCCESS
        // ==========================================

        return res.status(201).json({

            success: true,

            message: "Order placed successfully",

            orderId: orderId

        });


    } catch (error) {


        // ==========================================
        // ROLLBACK
        // ==========================================

        if (connection) {

            try {

                await connection.rollback();

            } catch (rollbackError) {

                console.error(
                    "ROLLBACK ERROR:",
                    rollbackError
                );

            }

        }


        console.error(
            "PLACE ORDER ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Failed to place order",

            error: error.message

        });


    } finally {


        // ==========================================
        // RELEASE CONNECTION
        // ==========================================

        if (connection) {

            connection.release();

        }

    }

});


// ==========================================
// GET ALL ORDERS
// ADMIN
// GET /api/orders
// ==========================================

router.get("/", async(req, res) => {

    try {

        const [orders] =
        await db.execute(

            `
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
                `

        );


        return res.json({

            success: true,

            orders: orders

        });


    } catch (error) {

        console.error(
            "GET ORDERS ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Failed to fetch orders"

        });

    }

});


// ==========================================
// GET ONE ORDER
// GET /api/orders/:id
// ==========================================

router.get("/:id", async(req, res) => {

    try {

        const orderId =
            req.params.id;


        // ==========================================
        // GET ORDER
        // ==========================================

        const [orders] =
        await db.execute(

            `
                SELECT
                    id,
                    username,
                    email,
                    address,
                    total,
                    status,
                    created_at
                FROM orders1
                WHERE id = ?
                `,

            [orderId]

        );


        if (orders.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }


        // ==========================================
        // GET ORDER ITEMS
        // ==========================================

        const [items] =
        await db.execute(

            `
                SELECT
                    id,
                    order_id,
                    product_id,
                    product_name,
                    price,
                    quantity
                FROM order_items2
                WHERE order_id = ?
                ORDER BY id ASC
                `,

            [orderId]

        );


        // ==========================================
        // RESPONSE
        // ==========================================

        return res.json({

            success: true,

            order: orders[0],

            items: items

        });


    } catch (error) {

        console.error(
            "GET ONE ORDER ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Failed to fetch order"

        });

    }

});


// ==========================================
// UPDATE ORDER STATUS
// ADMIN
// PUT /api/orders/:id/status
// ==========================================

router.put("/:id/status", async(req, res) => {

    try {

        const orderId =
            req.params.id;

        const {
            status
        } = req.body;


        // ==========================================
        // VALIDATE STATUS
        // ==========================================

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];


        if (!status ||
            !allowedStatuses.includes(status)
        ) {

            return res.status(400).json({

                success: false,

                message: "Invalid order status"

            });

        }


        // ==========================================
        // UPDATE STATUS
        // ==========================================

        const [result] =
        await db.execute(

            `
                UPDATE orders1
                SET status = ?
                WHERE id = ?
                `,

            [
                status,
                orderId
            ]

        );


        // ==========================================
        // ORDER NOT FOUND
        // ==========================================

        if (
            result.affectedRows === 0
        ) {

            return res.status(404).json({

                success: false,

                message: "Order not found"

            });

        }


        // ==========================================
        // SUCCESS
        // ==========================================

        return res.json({

            success: true,

            message: "Order status updated successfully",

            orderId: orderId,

            status: status

        });


    } catch (error) {

        console.error(
            "UPDATE ORDER STATUS ERROR:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Failed to update order status"

        });

    }

});


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;