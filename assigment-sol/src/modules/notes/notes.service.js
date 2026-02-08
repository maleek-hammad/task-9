import { NotesModel} from "../../DB/model/notes.model.js"
import { UserModel } from "../../DB/model/index.js"
import { error } from "node:console"


// create note 
export const createNote = async (userId,inputs) => {
    const {title,content} = inputs
    const findUser = await UserModel.findById( userId )
    if (!findUser) {
    throw new Error("user not found")
    }

    const note = await NotesModel.create({title,content,userId})
    return note
}

// update note 
export const updateNOte = async (userId,noteId,inputs) => {
    const {title,content} = inputs
    

    const findNote = await NotesModel.findById(noteId)
    if (!findNote) {
        throw new Error("note not found")
    }

    if (findNote.userId.toString() !== userId.toString()) {
        throw new Error("you are not the owner")
    }

    const note = await NotesModel.updateOne({_id : noteId},{$set:{
        title:title,
        content:content
    }})
    const updatedNote = await NotesModel.findById(noteId)
    return updatedNote
}

// replace note

export const replaceNote = async (userId,noteId,inputs) => {
    const {title,content} = inputs
    

    const findNote = await NotesModel.findById(noteId)
    if (!findNote) {
        throw new Error("note not found")
    }

    if (findNote.userId.toString() !== userId.toString()) {
        throw new Error("you are not the owner")
    }

    const note = await NotesModel.replaceOne({_id : noteId},{
        title,
        content,
        userId,
    })
    const replacedNote = await NotesModel.findById(noteId)
    return replacedNote
}

// update all title 


export const updateAllTitle = async (userId,inputs) => {
    const {title} = inputs
    const findUser = await UserModel.findById(userId)
    if (!findUser) {
        throw new error("user not found")
    }
    const note = await NotesModel.updateMany({userId:userId},{
        title:title
    })
    
}

// delete one note 

export const deleteOneNote = async (userId,noteId) => {
    const note = await NotesModel.findOneAndDelete({$and:[{userId:userId},{_id:noteId}]})
    return note
}

// reteive list 




// Get a note by its id
export const getNOtebyID = async (userId,noteId) => {
    const note = await NotesModel.findOne({$and:[{userId:userId},{_id:noteId}]})
    return note
}

// get note by content
export const getNOtebyContent = async (userId,content) => {
    const note = await NotesModel.findOne({$and:[{userId:userId},{content:content}]})
    return note
}
// get all notes
export const getAllNOtes = async (userId) => {
    const note = await NotesModel.find({userId:userId},
    ).select("title userId createdAt").populate("userId", "email")

    return note
}


// getAllNOtesWithAgg
export const getAllNOtesWithAgg = async (userId) => {
    const note = await NotesModel.aggregate(
        [
            {
                $match:{userId:userId}
            },{
                $lookup:{
                    from:"users",
                    localField:"userId",
                    foreignField:"_id",
                    as:"creator"
                }
            },{
                
            }
        ]
    )

    return note
}


// finaaaaaaaly

export const deleteNOtebyID = async (userId,noteId) => {
    const note = await NotesModel.deleteMany({userId:userId})
    return note
}
