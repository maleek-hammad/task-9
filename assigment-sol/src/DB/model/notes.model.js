import mongoose from "mongoose";
const NotesSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        validate:{
            validator:function (title) {
                return title !== title.toUpperCase()
            }
        }
    },
    content:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.ObjectId,
        required:true,
        ref:"User"
    }
}
,
{
    strict:true,
    timestamps:true

})

export const NotesModel = mongoose.models.Notes || mongoose.model("Note",NotesSchema)