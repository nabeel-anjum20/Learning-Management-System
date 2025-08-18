import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
    userName:{
        type:String,
        required:true
    } , 
    
    userEmail:{
        type:String,
        required:true
    } , 


    userPassword:{
        type:String,
        required:true
    } , 

    userRole:{
        type:String,
        required:true
    } , 
})


const User = mongoose.model("Users" , userSchema)

export default User