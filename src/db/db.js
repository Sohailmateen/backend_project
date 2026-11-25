const mongoose = require("mongoose");

async function connectDB() {
    try{
        await mongoose.connect(
            process.env.MONGO_URI,
            { family: 4 }
        );
        console.log("Connected to Database")

    }catch (error){
        console.error("Database connection failed: ", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;