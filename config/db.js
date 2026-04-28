import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOURI)
        // Connect mongoose ka ek function hy , connection string ko connect krny k lye

        console.log("Mongo DB is connected");
        
    } catch (error) {
        console.log(error);
    }
};

export default connectDB