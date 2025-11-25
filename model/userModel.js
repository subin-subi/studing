

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { 
        type: String,
         required: true
         },
    email: { 
        type: String, unique: true,
         required: true 
        },
    mobileNo: { 
        type: Number, unique: true,
         required: true 
        },
    password: { 
        type: String,
         required: true 
        }, 
   
    isActive: { 
        type: Boolean, 
        default: true
     }
}, { timestamps: true }); 

export default mongoose.model("User", userSchema);
