const ValidationError = require("../exception/validation.exception")

const bodyValidator = (schema) =>{
   return async (req,res,next)=>{
    try {
        const data = req.body
        await schema.validateAsync(data)
        next()
    } catch (exception) {
        const errorMsg = {}
        exception.details.map((error)=>{
            errorMsg[error.context.label] = error.message
        })
        console.log("BodyValidate: ",exception)
        next(new ValidationError({data:errorMsg}))
    }
   }
}

module.exports = bodyValidator