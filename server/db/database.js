import mongoose from "mongoose" ;
const connectdb=async ()=>{
    try{
        await mongoose.connect(process.env.mongo_uri)
         console.log("mongodb connected....");
    }
    catch(err){
        console.log("mongodb not connected");
        
        console.log(err);

    }
   
}
export default connectdb;