const mongoose=require("mongoose");
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongodb connected ")

    }
    catch(err){
        console.log("Unable to connect",err);
    }
};
module.exports=connectDB