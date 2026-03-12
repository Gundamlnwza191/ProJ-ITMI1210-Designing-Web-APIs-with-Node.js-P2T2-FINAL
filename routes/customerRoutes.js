const express = require("express")
const router = express.Router()
const Customer = require("../models/Customer")


// หน้า register

router.get("/register", (req,res)=>{

    res.render("registerCustomer")

})


// สมัครสมาชิก

router.post("/register", async (req,res)=>{

    const {username, phone} = req.body

    const newCustomer = new Customer({
        username,
        phone
    })

    await newCustomer.save()

    res.redirect("/auth/index")

})


module.exports = router
