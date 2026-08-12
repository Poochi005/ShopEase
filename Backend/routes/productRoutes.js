// ==========================================
// SHOP EASE - PRODUCT ROUTES
// ==========================================

const express = require("express");
const db = require("../config/db");

const router = express.Router();


// ==========================================
// GET ALL PRODUCTS
// GET /api/products
// ==========================================

router.get("/", async(req, res) => {

    try {

        const [products] = await db.execute(
            `
            SELECT
                id,
                name,
                category,
                price,
                image
            FROM products2
            ORDER BY id DESC
            `
        );

        res.status(200).json(products);

    } catch (error) {

        console.error(
            "GET PRODUCTS ERROR:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        });

    }

});


// ==========================================
// GET ONE PRODUCT
// GET /api/products/:id
// ==========================================

router.get("/:id", async(req, res) => {

    try {

        const { id } = req.params;

        const [products] = await db.execute(
            `
            SELECT
                id,
                name,
                category,
                price,
                image
            FROM products2
            WHERE id = ?
            `, [id]
        );


        if (products.length === 0) {

            return res.status(404).json({
                message: "Product not found"
            });

        }


        res.status(200).json(products[0]);

    } catch (error) {

        console.error(
            "GET PRODUCT ERROR:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch product",
            error: error.message
        });

    }

});


// ==========================================
// ADD PRODUCT
// POST /api/products
// ==========================================

router.post("/", async(req, res) => {

    try {

        const {
            name,
            category,
            price,
            image
        } = req.body;


        // ------------------------------------------
        // VALIDATION
        // ------------------------------------------

        if (!name || String(name).trim() === "") {

            return res.status(400).json({
                message: "Product name is required"
            });

        }


        if (
            price === undefined ||
            price === null ||
            price === "" ||
            Number(price) < 0
        ) {

            return res.status(400).json({
                message: "Valid price is required"
            });

        }


        // Category optional
        const productCategory =
            category && String(category).trim() !== "" ?
            String(category).trim() :
            "General";


        const productName =
            String(name).trim();


        const productImage =
            image && String(image).trim() !== "" ?
            String(image).trim() :
            null;


        // ------------------------------------------
        // INSERT
        // ------------------------------------------

        const [result] = await db.execute(
            `
            INSERT INTO products2
            (
                name,
                category,
                price,
                image
            )
            VALUES (?, ?, ?, ?)
            `, [
                productName,
                productCategory,
                Number(price),
                productImage
            ]
        );


        // ------------------------------------------
        // RESPONSE
        // ------------------------------------------

        res.status(201).json({

            message: "Product added successfully",

            product: {

                id: result.insertId,

                name: productName,

                category: productCategory,

                price: Number(price),

                image: productImage

            }

        });


    } catch (error) {

        console.error(
            "ADD PRODUCT ERROR:",
            error
        );

        res.status(500).json({

            message: "Failed to add product",

            error: error.message

        });

    }

});


// ==========================================
// UPDATE PRODUCT
// PUT /api/products/:id
// ==========================================

router.put("/:id", async(req, res) => {

    try {

        const { id } = req.params;

        const {
            name,
            category,
            price,
            image
        } = req.body;


        // ------------------------------------------
        // VALIDATION
        // ------------------------------------------

        if (!name || String(name).trim() === "") {

            return res.status(400).json({
                message: "Product name is required"
            });

        }


        if (
            price === undefined ||
            price === null ||
            price === "" ||
            Number(price) < 0
        ) {

            return res.status(400).json({
                message: "Valid price is required"
            });

        }


        const productCategory =
            category && String(category).trim() !== "" ?
            String(category).trim() :
            "General";


        const productName =
            String(name).trim();


        const productImage =
            image && String(image).trim() !== "" ?
            String(image).trim() :
            null;


        // ------------------------------------------
        // UPDATE
        // ------------------------------------------

        const [result] = await db.execute(
            `
            UPDATE products2
            SET
                name = ?,
                category = ?,
                price = ?,
                image = ?
            WHERE id = ?
            `, [
                productName,
                productCategory,
                Number(price),
                productImage,
                id
            ]
        );


        // ------------------------------------------
        // CHECK PRODUCT
        // ------------------------------------------

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Product not found"
            });

        }


        // ------------------------------------------
        // RESPONSE
        // ------------------------------------------

        res.status(200).json({

            message: "Product updated successfully",

            product: {

                id: Number(id),

                name: productName,

                category: productCategory,

                price: Number(price),

                image: productImage

            }

        });


    } catch (error) {

        console.error(
            "UPDATE PRODUCT ERROR:",
            error
        );

        res.status(500).json({

            message: "Failed to update product",

            error: error.message

        });

    }

});


// ==========================================
// DELETE PRODUCT
// DELETE /api/products/:id
// ==========================================

router.delete("/:id", async(req, res) => {

    try {

        const { id } = req.params;


        const [result] = await db.execute(
            `
            DELETE FROM products2
            WHERE id = ?
            `, [id]
        );


        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Product not found"
            });

        }


        res.status(200).json({

            message: "Product deleted successfully",

            deletedId: Number(id)

        });


    } catch (error) {

        console.error(
            "DELETE PRODUCT ERROR:",
            error
        );

        res.status(500).json({

            message: "Failed to delete product",

            error: error.message

        });

    }

});


// ==========================================
// TEST PRODUCT ROUTE
// GET /api/products/test
// ==========================================

router.get("/test", (req, res) => {

    res.json({

        message: "Product routes working",

        api: "/api/products",

        status: "OK"

    });

});


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;