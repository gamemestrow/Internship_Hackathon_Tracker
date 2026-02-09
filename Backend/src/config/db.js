const mongoose = require("mongoose")

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/internship")
        console.log('connected to db')
    } catch (error) {
        console.log("db error",error)
    }
}

module.exports = connectDb;