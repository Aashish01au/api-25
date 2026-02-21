const mongoose = require("mongoose")
const addressSchema = new mongoose.Schema({
    stName:String,
    lat:Number,
    long:Number,
    wardNo:Number,
    ruralDev:String,
    district:String,
    state:String
})
const UserSchema  = new mongoose.Schema({
    name:{
        type:String,
        require:true,
        min:3
    },
    email:{
        type:String,
        unique:true,
        require:true
    },
    role:{
        type:String,
        enum:["admin","seller","customer"],
        require:true,
        default:"customer"
    },
    status:{
        type:String,
        enum:["active","inactive"],
        default:"inactive",
        require:true
    },
    password:String,
    otp:String,
    authToken:String,
    forgetToken:String,
    expiryTime:String,
    profile:String,
    address:{
        shipping:addressSchema,
        billing:addressSchema
    },
    createdBy:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        default:null,
        require:true
    },
    updatedBy:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        default:null,
        require:true
    }
},{
    timestamps:true,
    autoCreate:true,
    autoIndex:true
})


const UserModel =  mongoose.model("User",UserSchema)
module.exports = UserModel 