require("dotenv").config()
const mongoose = require("mongoose")
mongoose.connect(process.env.MONGODB_URL,{
    dbName:process.env.MONGODB_NAME,
    autoCreate:true,
    autoIndex:true
}).then((db)=>{
    console.log("MongoDB Server Connected Successfully")
}).catch((error)=>{
    console.log("Error Connecting Mongodb Server!!!")
})