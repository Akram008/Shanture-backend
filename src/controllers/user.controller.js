import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const generateAccessToken = async (userId) => {
    try {
        const user = await User.findById(userId) 
        const accessToken = user.generateAccessToken() 
        
        return {accessToken}
    } catch (error) {
        console.log(400, 'Something went wrong while generating the token!')
    }
}

const registerUsers = asyncHandler( async (req, res) => {


})

const registerUser = asyncHandler(async(req, res)=>{
    const {name, region, type} = req.body 

    if([name, region, type].some(each => each.trim() === '')){
        throw new ApiError(400, 'All fields are required !') 
    }

    const customer = await User.create(
        {
            name, 
            region, 
            type 
        } 
    )

    return res
    .status(200)
    .json(new ApiResponse(200, customer, 'Customer registered successfully!')) 
})

const login = asyncHandler(async function(req, res){
    const {name} = req.body 

    if(name.trim()=== ''){
        throw new ApiError(400, 'User Credentials are required!') 
    }

    const user = await User.findOne({name})

    if(!user){
        throw new ApiError(404, 'User not found!') 
    }

    const {accessToken} = await generateAccessToken(user._id) 

    return res
    .status(200)
    .cookie('AccessToken', accessToken)
    .json(new ApiResponse(200, user, 'User loggedIn successfully!'))
})

const logout = asyncHandler(async function(req, res){
    return res
    .status(200)
    .clearCookie("AccessToken")
    .json(new ApiResponse(200, {}, "User Successfully LoggedOut!"))
})

const getUser = asyncHandler(async(req, res)=> {
    const userId = req.user?._id 
    
    const user = await User.findById(userId)?.select('-password -refreshToken') 

    if(!user){
        throw new ApiError(404, 'Something went wrong while fetching the user!') 
    }

    return res
    .status(200)
    .json(new ApiResponse(200, user, "User is fetched successfully!"))
})

export {registerUsers, registerUser, login, logout ,getUser}