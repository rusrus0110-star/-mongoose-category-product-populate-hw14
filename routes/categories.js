import express from "express";

import Category from "../models/Category.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    const category = await Category.create({
      name,
    });

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Category already exists",
        error: error.message,
      });
    }

    res.status(500).json({
      message: "Failed to create category",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get categories",
      error: error.message,
    });
  }
});

export default router;
