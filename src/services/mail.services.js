const nodemailer  = require("nodemailer")
const AppError = require("../exception/appError.exception")
require("dotenv").config()

class MailServcies{
    transporter = {}
    constructor(){
        try {
            this.transporter = nodemailer.createTransport({
                host:process.env.SMTP_HOST,
                port:process.env.SMTP_PORT,
                auth:{
                    user:process.env.SMTP_USER,
                    pass:process.env.SMTP_PSW
                }
            }) 
        } catch (exception) {
            throw new AppError({message:"Error Connecting SMTP Server"})
        }
    }

    sendEmail = async ({to,sub,message})=>{
        try {
            let response = await this.transporter.sendMail({
                to:to,
                from:process.env.SMTP_FROM_ADDR,
                subject:sub,
                html:message
            })

            return response
        } catch (exception) {
            throw new AppError({message:"Error Sending Email",code:500})
        }
    }
}

const mailSvc = new  MailServcies()
module.exports = mailSvc
