import { Router } from "express";
import { createNote, deleteNOtebyID, deleteOneNote, getAllNOtes, getNOtebyContent, getNOtebyID, replaceNote, updateAllTitle, updateNOte } from "./notes.service.js";
import { auth } from "../../common/utils/security/JWT.js";
const router = Router()



router.post('/',auth,async (req,res,next)=>{
    try {
        const note = await createNote(req.userId,req.body)
        return res.status(201).json({message:`done created note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed created note`,error:error.message})
    }
})

router.patch('/:id',auth,async (req,res,next)=>{
    try {
        

        const note = await updateNOte(req.userId,req.params.id,req.body)
        return res.status(201).json({message:`done updated note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed updated note`,error:error.message})
    }
})
router.put('/replace/:id',auth,async (req,res,next)=>{
    try {
        

        const note = await replaceNote(req.userId,req.params.id,req.body)
        return res.status(200).json({message:`done replaced note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed replaced note`,error:error.message})
    }
})

router.post('/all',auth,async (req,res,next)=>{
    try {
        
        
        const note = await updateAllTitle(req.userId,req.body)
        return res.status(200).json({message:`done updated title`})
    } catch (error) {
        return res.status(404).json({message:`failed updated title`,error:error.message})
    }    
})    

// static routes => ده سؤال رقم 9 
router.get('/note-with-user',auth,async (req,res,next)=>{
    try {
        

        const note = await getAllNOtes(req.userId)
        return res.status(200).json({message:`done  note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed to find`,error:error.message})
    }
})


router.delete('/:id',auth,async (req,res,next)=>{
    try {
        

        const note = await deleteOneNote(req.userId,req.params.id)
        return res.status(200).json({message:`done deleted note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed to delete`,error:error.message})
    }    
})    
router.get('/:id',auth,async (req,res,next)=>{
    try {
        

        const note = await getNOtebyID(req.userId,req.params.id)
        return res.status(200).json({message:`done  note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed to find`,error:error.message})
    }    
})    
router.get('/content/note-by-content',auth,async (req,res,next)=>{
    try {
        

        const note = await getNOtebyContent(req.userId,req.query.content)
        return res.status(200).json({message:`done  note`,note})
    } catch (error) {
        return res.status(404).json({message:`failed to find`,error:error.message})
    }    
})    
router.delete('/',auth,async (req,res,next)=>{
    try {
        

        const note = await deleteNOtebyID(req.userId)
        return res.status(200).json({message:`done deleted notes`})
    } catch (error) {
        return res.status(404).json({message:`failed to delete`,error:error.message})
    }    
})    

export default router