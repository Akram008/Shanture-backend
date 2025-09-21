import mongoose from "mongoose";
import jwt from 'jsonwebtoken' 

const userSchema = new mongoose.Schema(
    {
        name: String, 
        region: String, 
        type: String
    },{timestamps: true}
)

userSchema.methods.generateAccessToken = function () {
    return jwt.sign({
        _id: this._id
    },
        process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
    )
}

export const User = mongoose.model('User', userSchema)

