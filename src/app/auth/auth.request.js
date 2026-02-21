const Joi = require("joi")
let regsiterUserSchema = Joi.object({
    name:Joi.string().min(3).required(),
    email:Joi.string().email().required(),
    role:Joi.string().regex(/^(admin|seller|customer$)/).required(),
    status:Joi.string().regex(/^(active|inactive)$/)
})

module.exports ={
    regsiterUserSchema
}