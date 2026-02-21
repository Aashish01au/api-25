const AccessDenied = require("../exception/accessDenied.exception")

const permissionCheck =  async (role) =>{
    return (req,res,next)=>{
        try {
        next()
        } catch (exception) {
            next( new AccessDenied())
        }
    }
}

module.exports = permissionCheck