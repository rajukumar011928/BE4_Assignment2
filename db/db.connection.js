const mongoose = require("mongoose")
require("dotenv").config()

const mongoUrl = process.env.MONGODB

const initaizationDataBase = async () => {
    await mongoose.connect(mongoUrl)
    .then(() => {
        console.log("Database connected successfully")
    })
    .catch(() => {
        console.log("Failed to connect Database")
    })
}
module.exports = {initaizationDataBase}