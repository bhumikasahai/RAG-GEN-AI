const mongoose = require('mongoose')

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Databse connected sccessfully")
    }
    catch(err){
        console.log(err)
    }
    
}


module.exports = connectDb