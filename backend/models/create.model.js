const mongoose=require('mongoose')

const NotesSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    paragraph:{
        type:String
    },
    
},
{
    timestamps:true
}
)
const Notes=mongoose.model('Notes',NotesSchema)

module.exports=Notes;