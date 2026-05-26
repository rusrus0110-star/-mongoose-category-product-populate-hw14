import express from "express";
import "dotenv/config";

import { connectToDatabase } from "./config/db.js";

import categoriesRouter from "./routes/categories.js";
import productsRouter from "./routes/products.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Mongoose Category Product API is running",
    relationship: "One Category -> Many Products",
    endpoints: {
      createCategory: "POST /categories",
      getCategories: "GET /categories",
      createProduct: "POST /products",
      getProducts: "GET /products",
      getProductById: "GET /products/:id",
    },
  });
});

app.use("/categories", categoriesRouter);
app.use("/products", productsRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

async function startServer() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
