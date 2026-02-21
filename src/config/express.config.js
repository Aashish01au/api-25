const express = require("express")
const routes = require("../routes")
const app = express()
require("mongoose")
app.use(express.json())
app.use(express.urlencoded({
    extended:true
}))
app.use("/asset",express.static("./public/uploaders/"))
app.use("/",routes)
app.use((req,res,next)=>{
    next({code:404, message:"Page not found!!!"})
})
app.use((error,req,res,next)=>{
    const statusCode = error.code ?? 500
    const result = error.data ?? null
    const message = error.message ?? "Internal Server Error"

    res.status(statusCode).json({
        result:result,
        message : message,
        meta:null
    })
})
module.exports = app