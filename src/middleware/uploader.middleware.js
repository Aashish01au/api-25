const multer = require("multer")
const fs = require("fs")
const randomString = require("../utilities/helpers")
const ValidationError = require("../exception/validation.exception")
const myStorage = multer.diskStorage({
    destination : (req,file,cb) =>{
        const path = "./public/uploaders/"
        if(!fs.existsSync(path)){
            fs.mkdirSync(path,{recursive:true})
        }
        cb(null,path)
    },
    filename : (req,file,cb) =>{
        const  ext = file.originalname.split(".").pop()
        let fielName = Date.now()+"-"+randomString(10)+"."+ext
        cb(null,fielName)
    } 
})
const imageFilter = (req,file,cb)=> {
    const ext = file.originalname.split(".").pop()
    if(["jpg","jpeg","png","svg","gif","webp","bmp"].includes(ext.toLowerCase())){
        cb(null,true)
    }else{
        cb(new ValidationError({data:{image:"Image format not supported!!!.."}}))
    }
}
const uploader = multer({
    storage:myStorage,
   fileFilter:imageFilter,
   limits:{
    fileSize:2*1024*1024
   }
})

module.exports = uploader