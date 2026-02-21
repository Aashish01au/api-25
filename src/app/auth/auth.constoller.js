const mailSvc = require("../../services/mail.services")
const authSvc = require("./auth.services")

class AuthController{
    register = async (req,res,next)=>{
        try {
           const user = authSvc.transformRegisterData(req)
           console.log(user)
        //    await mailSvc.sendEmail({
        //     to:user.email,
        //     sub:"uSER REGISTER ",
        //     message:`
        //     <h1>Dear ${user.name}</h1><br>
        //     <h1>Token = ${user.token}</h1>
        //     `
        //    })
            res.json({
                result:user,
                message:"User register Successfully",
                meta:null
            })
        } catch (exception) {
            next(exception)
        }
    }
}

const authCtrl = new AuthController()
module.exports = authCtrl