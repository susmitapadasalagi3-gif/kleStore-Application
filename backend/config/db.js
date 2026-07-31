const mongoose = require('mongoose');


const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database is Connected")
    }catch(error){
        console.log("Database is not Connected",error);
    }
}

module.exports = connectDB;