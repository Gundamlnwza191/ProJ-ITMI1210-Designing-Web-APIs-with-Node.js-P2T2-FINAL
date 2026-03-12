const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


/* =========================
   📌 READ - แสดงสินค้าทั้งหมด
========================= */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().lean();
    return res.render("products", { products });
  } catch (err) {
    console.error(err);
    return res.send("Error loading products");
  }
});


/* =========================
   📌 CREATE - หน้าเพิ่มสินค้า
========================= */
router.get("/add", (req, res) => {
  res.render("addProducts");
});


/* =========================
   📌 CREATE - บันทึกสินค้า
========================= */
router.post("/add", async (req, res) => {
  try {

    const newProduct = new Product({
    name: req.body.name,
    description: req.body.description,
    cost: req.body.cost,
    price: req.body.price,
    stock: req.body.stock,
    category: req.body.category,
    imageUrl: req.body.imageUrl
  });


    await newProduct.save();

    return res.redirect("/products");

  } catch (err) {
    console.error(err);
    return res.send("Error adding product");
  }
});


/* =========================
   📌 UPDATE - หน้าแก้ไขสินค้า
========================= */
router.get("/edit/:id", async (req, res) => {
  try {

    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      return res.send("Product not found");
    }

    return res.render("editProducts", { product });

  } catch (err) {
    console.error(err);
    return res.send("Error loading product");
  }
});


/* =========================
   📌 UPDATE - บันทึกการแก้ไข
========================= */
router.post("/edit/:id", async (req, res) => {
  try {

    await Product.findByIdAndUpdate(
  req.params.id,
  {
    name: req.body.name,
    description: req.body.description,
    cost: req.body.cost,
    price: req.body.price,
    stock: req.body.stock,
    category: req.body.category,
    imageUrl: req.body.imageUrl
  },
  { new: true }
);


    return res.redirect("/products");

  } catch (err) {
    console.error(err);
    return res.send("Error updating product");
  }
});


/* =========================
   📌 DELETE - ลบสินค้า
========================= */
router.get("/delete/:id", async (req, res) => {
  try {

    await Product.findByIdAndDelete(req.params.id);

    return res.redirect("/products");

  } catch (err) {
    console.error(err);
    return res.send("Error deleting product");
  }
});


module.exports = router;
