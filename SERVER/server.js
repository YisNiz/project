require("dotenv").config()
const express = require('express')
const mongoose = require("mongoose")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConnection")
const path = require('path');

connectDB()
const PORT = process.env.PORT || 7000
const app = express()

app.use(express.json())
app.use('/prod', express.static(path.join(__dirname, 'public/prod')));
app.use(cors(corsOptions))

app.get('/',(req,res)=>{
res.send("Hello world!!")
})

mongoose.connection.once('open', () => {
    console.log('connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}`)
    })
})
mongoose.connection.on('error', err => {
    console.log(err)
})

app.use("/api/user",require("./Routes/userRoutes"))
app.use("/api/product",require("./Routes/productRoutes"))
app.use("/api/bag",require("./Routes/bagRoutes"))
