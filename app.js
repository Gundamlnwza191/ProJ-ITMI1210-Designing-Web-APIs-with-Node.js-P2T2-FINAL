const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const customerRoutes = require("./routes/customerRoutes");
const orderRoutes = require("./routes/orderRoutes")
const userRoutes = require("./routes/userRoutes")




// Model
const Product = require("./models/Product");

const app = express();
//ชื่อแสดงหน้าหลัก
const session = require("express-session");

/* ==============================
   🔹 Middleware
================================ */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session ต้องอยู่ตรงนี้
app.use(session({
  secret: "pos-secret",
  resave: false,
  saveUninitialized: true
}));

// เพิ่มตรงนี้
app.use((req, res, next) => {
  res.locals.user = req.session.user
  next()
});

//logout
app.get("/logout", (req, res) => {

    req.session.destroy((err) => {
        if (err) {
            console.log(err)
        }

        res.redirect("/auth/login")
    })

})



/* ==============================
   🔹 View Engine
================================ */
app.set("view engine", "ejs");

/* ==============================
   🔹 Routes
================================ */

// หน้า POS (ดึงสินค้าไปแสดง)
app.get("/", (req, res) => {
  res.redirect("/auth/login");
});



// ระบบ Login / Register
app.use("/auth", authRoutes);





// ระบบจัดการสินค้า
app.use("/products", productRoutes);

// ระบบจัดการลูกค้า member

app.use("/customer", customerRoutes)


// ระบบจัดการ order (หน้า dashboard)
app.use("/", orderRoutes)

app.use("/", userRoutes)

/* ==============================
   🔹 Connect MongoDB
================================ */
mongoose.connect("mongodb://localhost:27017/POS")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

/* ==============================
   🔹 Start Server
================================ */
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
