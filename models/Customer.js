const mongoose = require("mongoose")

const customerSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true,
        unique: true
    },

    points: {
        type: Number,
        default: 0
    }

})

module.exports = mongoose.model("Customer", customerSchema)
