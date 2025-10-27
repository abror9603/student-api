const mongoose = require('mongoose')

const connectDB = async () => {
    mongoose.set('strictQuery', false)
    const connecting = await mongoose.connect(process.env.MONGO_URI)
    console.log(`Mongoose connect on port: ${connecting.connection.host}`)
}

module.exports = connectDB