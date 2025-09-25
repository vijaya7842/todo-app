const mongoose=require('mongoose')

const connectdb=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/todoapp")
        console.log("database connected")
    }
    catch(err){
        console.log('database not connected')

    }
}
module.exports=connectdb;