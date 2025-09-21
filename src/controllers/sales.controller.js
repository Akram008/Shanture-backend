import { Sales } from "../models/sales.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {faker} from '@faker-js/faker' 

const seedSales = asyncHandler(async(req, res)=>{
    await Sales.deleteMany()

    const sales = [] 

    for(let i=1; i<=100; i++){
        sales.push({
            product: faker.commerce.productName(), 
            value: faker.number.int({min: 20, max: 100}),
            date: faker.date.between({
                from: '2023-09-21', 
                to: '2025-09-21' 
            })
        })
    }

    await Sales.insertMany(sales) 
    
    return res
    .status(200)
    .json(new ApiResponse(200, sales, 'Sales seeded!')) 
})

const getSales = asyncHandler(async(req, res)=>{
    const {start, end} = req.query

    const sales = await Sales.find({
        date: {$gte: new Date(start), $lte: new Date(end)} 
    }).sort({date: 1})  

    return res
    .status(200)
    .json(new ApiResponse(200, sales, 'All the relevent products are fetched!')) 
})

export {seedSales, getSales}  