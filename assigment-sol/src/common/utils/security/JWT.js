import JWT from "jsonwebtoken";
import { JWT_EXPIRE, JWT_SECRET } from "../../../../config/config.service.js";


export const createToken = (payload)=>{
    return JWT.sign(payload,JWT_SECRET,{ expiresIn:JWT_EXPIRE})
}


export const auth = (req, res, next) => {
    try {
        const token = req.headers.token
        if (!token) {
            throw new Error("token is required")
        }
        const decoded = JWT.verify(token, JWT_SECRET)  
        req.userId = decoded.userId
        next()
    } catch (error) {
        return res.status(401).json({
            message: "invalid token",
            error: error.message
        })
    }
}