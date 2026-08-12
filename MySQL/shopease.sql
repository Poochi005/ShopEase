-- ==========================================
-- SHOP EASE DATABASE
-- ==========================================

CREATE DATABASE IF NOT EXISTS shopease2;

USE shopease2;


-- ==========================================
-- USERS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS users2 (

    id INT AUTO_INCREMENT PRIMARY KEY,

    username VARCHAR(100) NOT NULL,

    email VARCHAR(100) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL

);


-- ==========================================
-- PRODUCTS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS products2 (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    category VARCHAR(100),

    price DOUBLE NOT NULL,

    image VARCHAR(200)

);


-- ==========================================
-- ORDERS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS orders1 (

    id INT AUTO_INCREMENT PRIMARY KEY,

    username VARCHAR(100),

    email VARCHAR(150),

    address TEXT,

    total DECIMAL(10,2) NOT NULL,

    status VARCHAR(50) DEFAULT 'Pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- ==========================================
-- ORDER ITEMS TABLE
-- ==========================================

CREATE TABLE IF NOT EXISTS order_items2 (

    id INT AUTO_INCREMENT PRIMARY KEY,

    order_id INT NOT NULL,

    product_id INT NOT NULL,

    product_name VARCHAR(255) NOT NULL,

    price DECIMAL(10,2) NOT NULL,

    quantity INT NOT NULL,

    CONSTRAINT fk_order_items_order

        FOREIGN KEY (order_id)

        REFERENCES orders1(id)

        ON DELETE CASCADE

);


-- ==========================================
-- REMOVE OLD PRODUCTS
-- ==========================================

DELETE FROM products2;


-- ==========================================
-- INSERT PRODUCTS
-- ==========================================

INSERT INTO products2
(name, category, price, image)
VALUES

-- Electronics

('Laptop', 'Electronics', 55000, 'laptop.jpg'),

('Smartphone', 'Electronics', 25000, 'mobile.jpg'),

('Gaming Laptop', 'Electronics', 75000, 'laptop1.jpg'),

('iPhone 15', 'Electronics', 65000, 'iphone.jpg'),

('Tablet', 'Electronics', 22000, 'tablet.jpg'),

('Bluetooth Speaker', 'Electronics', 3500, 'speaker.jpg'),

('Wireless Headphones', 'Electronics', 4500, 'headphones.jpg'),

('Power Bank', 'Electronics', 1500, 'powerbank.jpg'),

('Smart TV', 'Electronics', 45000, 'tv.jpg'),

('Keyboard', 'Electronics', 1200, 'keyboard.jpg'),


-- Fashion

('Running Shoes', 'Fashion', 3500, 'shoes.jpg'),

('Smart Watch', 'Fashion', 4500, 'watch.jpg'),

('Casual Sneakers', 'Fashion', 3000, 'shoes1.jpg'),

('Digital Watch', 'Fashion', 4000, 'watch1.jpg'),

('T-Shirt', 'Fashion', 799, 'tshirt.jpg'),

('Jeans', 'Fashion', 1999, 'jeans.jpg'),

('Hoodie', 'Fashion', 2499, 'hoodie.jpg'),

('Backpack', 'Fashion', 1599, 'backpack.jpg'),

('Sunglasses', 'Fashion', 1299, 'sunglasses.jpg'),

('Sports Cap', 'Fashion', 599, 'cap.jpg'),


-- Home & Kitchen

('Mixer Grinder', 'Home & Kitchen', 2500, 'mixer.jpg'),

('Juicer', 'Home & Kitchen', 2000, 'mixer1.jpg'),

('Electric Kettle', 'Home & Kitchen', 1800, 'kettle.jpg'),

('Coffee Maker', 'Home & Kitchen', 3500, 'coffee.jpg'),

('Air Fryer', 'Home & Kitchen', 6500, 'airfryer.jpg'),

('Rice Cooker', 'Home & Kitchen', 2800, 'ricecooker.jpg'),

('Toaster', 'Home & Kitchen', 2200, 'toaster.jpg'),

('Water Bottle', 'Home & Kitchen', 699, 'bottle.png'),

('Dinner Set', 'Home & Kitchen', 2499, 'dinner.png'),

('Non Stick Pan', 'Home & Kitchen', 1599, 'pan.jpg'),


-- Beauty & Health

('Face Wash', 'Beauty & Health', 499, 'facewash.jpg'),

('Face Cream', 'Beauty & Health', 699, 'facecream.jpg'),

('Sunscreen', 'Beauty & Health', 899, 'sunscreen.jpg'),

('Lip Balm', 'Beauty & Health', 299, 'lipbalm.jpg'),

('Perfume', 'Beauty & Health', 1999, 'perfume.jpg'),

('Hair Dryer', 'Beauty & Health', 1599, 'hairdryer.jpg'),

('Hair Straightener', 'Beauty & Health', 2499, 'straightener.jpg'),

('Body Lotion', 'Beauty & Health', 549, 'bodylotion.jpg'),

('Shampoo', 'Beauty & Health', 499, 'shampoo.jpg'),

('Face Serum', 'Beauty & Health', 1299, 'face-serum.jpg');


-- ==========================================
-- SAMPLE ADMIN USER
-- ==========================================

INSERT INTO users2
(username, email, password)

VALUES

('Admin', 'admin@gmail.com', '1234')

ON DUPLICATE KEY UPDATE

username = 'Admin',

password = '123456';


-- ==========================================
-- CHECK USERS
-- ==========================================

SELECT *
FROM users2;


-- ==========================================
-- CHECK PRODUCTS
-- ==========================================

SELECT *
FROM products2;


-- ==========================================
-- CHECK PRODUCTS IN ORDER
-- ==========================================

SELECT
    id,
    name,
    category,
    price,
    image

FROM products2

ORDER BY id;


-- ==========================================
-- SHOW TABLES
-- ==========================================

SHOW TABLES;


-- ==========================================
-- DESCRIBE USERS
-- ==========================================

DESCRIBE users2;


-- ==========================================
-- DESCRIBE PRODUCTS
-- ==========================================

DESCRIBE products2;


-- ==========================================
-- DESCRIBE ORDERS
-- ==========================================

DESCRIBE orders1;


-- ==========================================
-- DESCRIBE ORDER ITEMS
-- ==========================================

DESCRIBE order_items2;


-- ==========================================
-- CHECK ORDERS
-- ==========================================

SELECT *

FROM orders1

ORDER BY id DESC;


-- ==========================================
-- CHECK ORDER ITEMS
-- ==========================================

SELECT *

FROM order_items2

ORDER BY id DESC;


-- ==========================================
-- CHECK PRODUCT COUNT
-- ==========================================

SELECT COUNT(*) AS total_products

FROM products2;


-- ==========================================
-- CHECK PRODUCTS ORDER
-- ==========================================

SELECT *

FROM products2

ORDER BY id DESC;

DELETE FROM products2
WHERE id BETWEEN 354 AND 396;