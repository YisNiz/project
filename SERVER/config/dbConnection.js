const mongoose=require("mongoose")

const connectDB=  async()=>{
    try{
        await mongoose.connect(process.env.DATABASE)
    }
    catch (err){
     console.log("canot connection to DB:"+err);
    }
}
module.exports=connectDB
