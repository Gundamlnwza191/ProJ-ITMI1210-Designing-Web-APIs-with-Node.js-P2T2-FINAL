const express = require("express")
const router = express.Router()
const Order = require("../models/Order")
const ownerOnly = require("../middleware/roleMiddleware")


router.get("/dashboard", ownerOnly, async (req, res) => {

    const orders = await Order.find()

    let totalSales = 0

    orders.forEach(order => {
        totalSales += order.total
    })

    const dailyRevenue = new Array(31).fill(0)

    const productMap = {}

    orders.forEach(order => {

        const date = new Date(order.date)
        const day = date.getDate()

        dailyRevenue[day - 1] += order.total

        order.items.forEach(item => {

            if (!productMap[item.name]) {
                productMap[item.name] = 0
            }

            productMap[item.name] += item.qty

        })

    })

    const productLabels = Object.keys(productMap)
    const productData = Object.values(productMap)

    res.render("dashboard", {
            totalSales,
            dailyRevenue,
            productLabels,
            productData,
            orders,
            user: req.session.user
    })

})

module.exports = router
