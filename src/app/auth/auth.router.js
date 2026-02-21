const uploader = require("../../middleware/uploader.middleware")
const bodyValidator = require("../../middleware/validator.middleware")
const authCtrl = require("./auth.constoller")
const { regsiterUserSchema } = require("./auth.request")

const authRouter = require("express").Router()
authRouter.post("/register",uploader.single("profile"),bodyValidator(regsiterUserSchema),authCtrl.register)
authRouter.post("/verify-otp",authCtrl.register)
authRouter.post("/resend-otp",authCtrl.register)
authRouter.post("/activate/:tokken",authCtrl.register)
authRouter.post("/forget-password",authCtrl.register)
authRouter.post("/update-password/:token",authCtrl.register)
authRouter.get("/me",authCtrl.register)

module.exports = authRouter