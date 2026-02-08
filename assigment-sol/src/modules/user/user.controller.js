import { Router } from 'express'
import {  deleteUser, getUser, login, signup, updateUser } from './user.service.js';
import { auth } from '../../common/utils/security/JWT.js';
const router = Router(); 
router.post("/signup", async (req, res, next) => {
    try {
        const result = await signup(req.body)
        return res.status(201).json({ message: "Done signup", result })
        
    } catch (error) {
        
        return res.status(404).json({ message: "failed signup", error })
    }
})

router.post('/login',async (req,res,next) => {
    try {
        const token = await login(req.body)
        return res.status(200).json({ message: "Done login", token })
    } catch (error) {
        return res.status(401).json({ message: "failed login", error : error.message })
        
    }
})
router.patch('/',auth,async (req,res,next) => {
    try {
        const result = await updateUser(req.userId,req.body)

        return res.status(200).json({ message: " update sucess", result })
    } catch (error) {
        return res.status(401).json({ message: "failed update", error : error.message })
        
    }
})
router.delete('/',auth,async (req,res,next) => {
    try {
        const result = await deleteUser(req.userId)

        return res.status(200).json({ message: " delete sucess", result })
    } catch (error) {
        return res.status(404).json({ message: "delete update", error : error.message })
        
    }
})
router.get('/',auth,async (req,res,next) => {
    try {
        const result = await getUser(req.userId)

        return res.status(200).json({ message: " user found", result })
    } catch (error) {
        return res.status(404).json({ message: "not found", error : error.message })
        
    }
})

export default router