const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Product = require("../models/Product");


// หน้าแรก → ไป login
router.get("/", (req, res) => {
  res.redirect("/auth/login");
});


// หน้า login
router.get("/login", (req, res) => {
  res.render("login");
});


// หน้า index (POS)

router.get("/index", async (req, res) => {

  const products = await Product.find()

  res.render("index", {
    products: products,
    user: req.session.user
  })

})


// login
router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.send("User not found ❌");
  }

  if (user.password !== password) {
    return res.send("Password incorrect ❌");
  }

  req.session.user = user;

  res.redirect("/auth/index");

});


// หน้า register
router.get("/register", (req, res) => {
  res.render("register");
});


// สมัครสมาชิก
router.post("/register", async (req, res) => {

  const { username, email, password, confirmPassword, role } = req.body;

  if (password !== confirmPassword)
    return res.send("Password not match ❌");

  const existingUser = await User.findOne({ username });

  if (existingUser)
    return res.send("Username already exists ❌");

  await User.create({
    username,
    email,
    password,
    role
  });

  // เด้งกลับหน้า Manage Employees
  res.redirect("/employees");

});


module.exports = router;
