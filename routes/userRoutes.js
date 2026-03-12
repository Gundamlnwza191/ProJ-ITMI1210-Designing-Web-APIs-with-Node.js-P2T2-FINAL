const express = require("express");
const router = express.Router();
const User = require("../models/User");
const ownerOnly = require("../middleware/roleMiddleware")



// หน้า Manage Employees
router.get("/employees", ownerOnly, async (req, res) => {


    const users = await User.find();

    res.render("manageEmployees", {
         users: users,
        user: req.session.user
    });

});

// ลบพนักงาน
router.get("/deleteUser/:id", async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.redirect("/employees");

});


router.get("/employees", ownerOnly, async (req, res) => {

    const users = await User.find()

    res.render("manageEmployees", {
        users
    })

})

module.exports = router;
