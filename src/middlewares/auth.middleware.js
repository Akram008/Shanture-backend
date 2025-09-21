import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyJWT = asyncHandler(async function(req, res, next){
    try {
        const token = req.cookies.AccessToken 

        if(!token){
            throw new ApiError(404, 'Unauthorized Request!')
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET) 

        const user = await User.findById(decodedToken?._id).select('-password -refreshToken') 

        if (!user) {
            throw new ApiError(404, 'Invalid Access Token!')
        }

        req.user = user 
        next()
    } catch (error) {
        throw new ApiError(400, error)
    }
})