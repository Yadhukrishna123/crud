const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const port = 8080
const userModer = require("./modal/userModer")
const productModel = require("./modal/products")
const bookModal = require("./modal/books")

const app = express()

app.use(cors())
app.use(express.json())
mongoose.connect("mongodb+srv://yadhumv365_db_user:mnWBNsTZjg6asrHE@cluster0.gfqyj29.mongodb.net/Sample")



// user
app.post("/create_user", async (req, res) => {
    userModer.create(req.body)
        .then(users => res.json(users))
        .catch(err => res.json(err))

})
app.get("/getAllUser", async (req, res) => {
    try {
        const { name, page = 1, limit = 5 } = req.query
        let query = {};
        if (name) {
            query.name = { $regex: name, $options: "i" };
        }
        const skip = (page - 1) * limit;

        const users = await userModer.find(query)
            .skip(skip)
            .limit(Number(limit))

        const total = await userModer.countDocuments(query)

        res.json({
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / limit),
            users
        })

    } catch (error) {
        res.status(500).json({ error: err.message });

    }

})
app.get("/getUser/:id", (req, res) => {
    const id = req.params.id
    userModer.findById(id)
        .then(users => res.json(users)
        )
        .catch(err => res.json(err)
        )

})
app.put("/updateUser/:id", (req, res) => {
    const id = req.params.id
    userModer.findByIdAndUpdate({ _id: id }, { name: req.body.name, email: req.body.email, age: req.body.age })
        .then(users => res.json(users)
        )
        .catch(err => res.json(err)
        )

})
app.delete("/deleteUser/:id", (req, res) => {
    const id = req.params.id
    userModer.findByIdAndDelete(id)
        .then(res => res.json(res)
        )
        .catch(err => res.json(err)
        )

})


// product
app.post("/add_product", (req, res) => {
    productModel.create(req.body)
        .then(product => res.json(product))
        .catch(err => res.json(err))
})
app.get("/get_all_product", async (req, res) => {

    try {
        const { title, page = 1, limit = 5 } = req.query
        let query = {};
        if (title) {
            query.title = { $regex: title, $options: "i" };
        }
        const skip = (page - 1) * limit;

        const product = await productModel.find(query)
            .skip(skip)
            .limit(Number(limit))

        const total = await productModel.countDocuments(query)

        res.json({
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / limit),
            product
        })


    } catch (error) {
        res.status(500).json({ error: err.message });

    }


})
app.get("/getProduct/:id", (req, res) => {
    const id = req.params.id
    productModel.findById(id)
        .then(product => res.json(product)
        )
        .catch(err => res.json(err)
        )

})
app.put("/edit_products/:id", (req, res) => {
    const id = req.params.id
    productModel.findByIdAndUpdate({ _id: id }, { title: req.body.title, Catogary: req.body.Catogary, price: req.body.price, images: req.body.images })
        .then(product => res.json(product)
        )
        .catch(err => res.json(err)
        )
})

app.delete("/delete_product/:id", (req, res) => {
    const id = req.params.id
    productModel.findByIdAndDelete(id)
        .then(product => res.json(product)
        )
        .catch(err => res.json(err)
        )
})

// books

app.post("/add_book", (req, res) => {
    bookModal.create(req.body)
        .then(book => res.json(book))
        .catch(err => res.json(err))
})
app.get("/get_all_books", async (req, res) => {

    try {
        const { name, page = 1, limit = 5 } = req.query
        let query = {};
        if (name) {
            query.name = { $regex: name, $options: "i" };
        }
        const skip = (page - 1) * limit;

        const book = await bookModal.find(query)
            .skip(skip)
            .limit(Number(limit))

        const total = await bookModal.countDocuments(query)

        res.json({
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / limit),
            book
        })


    } catch (error) {
        res.status(500).json({ error: err.message });

    }

})

app.get("/get_book/:id", (req, res) => {
    const id = req.params.id
    bookModal.findById(id)
        .then(book => res.json(book)
        )
        .catch(err => res.json(err)
        )

})
app.put("/edit_book/:id", (req, res) => {
    const id = req.params.id
    bookModal.findByIdAndUpdate({ _id: id }, { name: req.body.name, author: req.body.author, pages: req.body.pages, price: req.body.price })
        .then(book => res.json(book)
        )
        .catch(err => res.json(err)
        )
})
app.delete("/delete_book/:id", (req, res) => {
    const id = req.params.id
    bookModal.findByIdAndDelete(id)
        .then(book => res.json(book)
        )
        .catch(err => res.json(err)
        )
})









app.listen(port, () => {
    console.log(`server is running on port ${port}`);

})