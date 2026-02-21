const UnAuthorized = require("../exception/unauthorized.exception")

const auth = (req,res,next)=>{
    try {
        next()
    } catch (exception) {
        next( new UnAuthorized())
    }
}

module.exports = auth