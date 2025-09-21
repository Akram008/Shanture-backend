import mongoose from "mongoose";

const salesSchema = new mongoose.Schema(
    {
        product: String, 
        value: Number, 
        date: Date 
    }, {timestamps: false} 
)

export const Sales = mongoose.model('Sales', salesSchema) 