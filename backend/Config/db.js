import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://user:1password1@cluster0.1b5mev3.mongodb.net/dood-del').then(()=>console.log("DB CONNECTED"));

}