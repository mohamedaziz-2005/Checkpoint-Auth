const express = require('express')
const { SignUp, SignIn } = require('../Controlles/User')
const { Validation, validSignUp, ValidSignIn } = require('../Middlewares/Validator')
const { isAuth } = require('../Middlewares/isAuth')



const userRouter = express.Router() 

userRouter.post('/SignUp' , validSignUp ,Validation ,SignUp)

userRouter.post('/SignIn' , ValidSignIn, Validation, SignIn )


userRouter.get('/CurrentUser' , isAuth , (req,res)=> res.send(req.user))






module.exports = userRouter