const mongoose=require('mongoose');

const connectDB=()=>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log(`Connected to database successfully`);
    }
    catch(error){
        console.error(`Error connecting to database: ${error}`);
    }
}


module.exports=connectDB;