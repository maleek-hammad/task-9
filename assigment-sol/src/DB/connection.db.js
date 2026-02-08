import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";




export const authenticateDB = async()=>{
    try {
        await mongoose.connect(DB_URI)
        console.log(`db connected sucessfully`);
    } catch (error) {
        
        console.log(`db connected failed : ${error}`);
        
    }
}