const randomString = require("../../utilities/helpers")
const UserModel = require("../user/user.model")

class  AuthServices {
     transformRegisterData=(data) =>{
        try {
            const user =  data.body
            user.profile = data.file.filename
            user.token = randomString(6)
            const timeAfterTwoHours = new Date(Date.now()+ 60*2*60*1000)
            user.expiryToken = timeAfterTwoHours
            user.status = "inactive"
            return user
        } catch (exception) {
            throw exception
        }
     }

     store = async (data)=>{
        try {
            const user = await UserModel(data)
            return user.save()
        } catch (exception) {
            throw exception
        }
     }


}

const authSvc = new AuthServices()
module.exports = authSvc