const mongoose = require("mongoose")

const bookScheme = new mongoose.Schema({
    name: String,
    author: String,
    pages: String,
    price: String,
})

const userModel = mongoose.model("books", bookScheme)

module.exports = userModel