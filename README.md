# Mongoose Category Product API - Homework 14

Express.js API with MongoDB, Mongoose, separated routes, one-to-many relationship, and `populate`.

## Description

This project was created as Homework 14.

The API demonstrates how to create a one-to-many relationship between `Category` and `Product` using Mongoose.

Implemented relationship:

- One category can have many products
- Each product belongs to one category
- Product stores a reference to Category using `ObjectId`
- `GET /products` returns products with full category data using Mongoose `populate`

The project uses a separated backend structure:

- `app.js` — main Express application
- `config/db.js` — MongoDB connection logic
- `models/` — Mongoose models
- `routes/` — API routes

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- Nodemon
- Postman

## Project Structure

```bash
mongoose-category-product-populate-hw14/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Category.js
│   └── Product.js
│
├── routes/
│   ├── categories.js
│   └── products.js
│
├── app.js
├── mongoose-category-product-api.postman_collection.json
├── homework-14-local.postman_environment.json
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```
