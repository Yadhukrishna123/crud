const mongoose = require("mongoose")

const productScheme = new mongoose.Schema({
    title: String,
    Catogary: String,
    price: String,
    images:[String]
})

const userModel = mongoose.model("products", productScheme)

module.exports = userModel