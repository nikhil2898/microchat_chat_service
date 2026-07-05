import mongoose from "mongoose"


 const connectDB = async() => {

    const url = process.env.MONGO_URI;

    if(!url) {
        throw new Error("Mongo url is missning");
    }
    try{

        await mongoose.connect(url);
        console.log("MongoDb connection successfull");

    } catch(err) {
        console.log("Error connecting Database: ",err);
        process.exit(1);
    }
}

export default connectDB;