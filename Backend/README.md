# ShopEase Backend - Step 1

This is the backend foundation for the ShopEase VS Code project.

Technology:
- Node.js
- Express
- MySQL
- JWT
- bcryptjs
- CORS

## 1. Install prerequisites

Install:
- Node.js LTS
- MySQL Server
- MySQL Workbench (recommended)
- Visual Studio Code

## 2. Create the database

Open MySQL Workbench and run:

database/schema.sql

This creates:
- users
- products
- cart_items
- orders
- order_items

## 3. Configure environment

Copy:

.env.example

to:

.env

Then change:

DB_PASSWORD=YOUR_MYSQL_PASSWORD
JWT_SECRET=your-long-secret

If your MySQL username is not root, change DB_USER too.

## 4. Install packages

Open the backend folder in VS Code terminal:

npm install

## 5. Start the server

Development mode:

npm run dev

or:

npm start

Expected:

ShopEase API running at http://localhost:5000

## 6. Test

Browser:
http://localhost:5000

Expected JSON:

{
  "message": "ShopEase API is running",
  "version": "1.0.0"
}

Authentication endpoints:

POST http://localhost:5000/api/auth/register
POST http://localhost:5000/api/auth/login

Example register JSON:

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123456"
}

Example login JSON:

{
  "email": "test@example.com",
  "password": "123456"
}

IMPORTANT:
Do not put real passwords or database credentials into source control.
.env is intended to remain private.

## Next steps

Step 2: Connect the ShopEase frontend to this API.
Step 3: Product management/admin APIs.
Step 4: Real cart APIs.
Step 5: Order/checkout APIs.
Step 6: Login/register UI and protected pages.
Step 7: Admin dashboard.
