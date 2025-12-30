const Notes=require('../models/create.model')

module.exports.CreateNotes=async (req,res)=>{
    try {
      const {title,paragraph} = req.body
      if(!title || !paragraph){
       return res.status(400).json({
            'message':'Please Enter all field'
        })
      }

      const NewNotes=await Notes.create( {
        title:title,
        paragraph:paragraph
      })


      res.status(201).json({
      success: true,
      message: "Note created successfully ",
      note:NewNotes,
    });
     
        
    } catch (error) {
        console.log('error in creating notes')
        res.status(500).json({
        success: false,
        message: "Server error while creating note",
    });
    }
}
module.exports.showNotes=async (req,res)=>{
  try{
  const notes=await Notes.find();
  if(!notes){
    res.status(404).json({"message":'there is notes in database'})
  }
   return res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
}
catch(error){
  res.status(500).json({"message":"Internal server error"})
}
} 

module.exports.deleteNotes=async(req,res)=>{
    console.log(req.params);
    
    try {
      const {id}=req.params
       await Notes.deleteOne({_id:id})
      res.status(200).json({"message":"deleted succesfully"})
    }
    catch (error) {
      console.log(error)
      res.status(500).json({'message':'internal server error'})
    }
 }

module.exports.EditNotes=async(req,res)=>{
  const {id}=req.params
  console.log(req.body)
  const{title,paragraph}=req.body
try {
  if(!id){
    return res.status(400).json({
      "message":"Enter Valid Notes"
    })}
    const update=await Notes.findByIdAndUpdate(id,{
      title,paragraph,
    },{new:true})

    if(!update){
      return res.status(401).json({
        "message":"error in update "
      })
    }
} catch (error) {
  console.log("error in update",error)
  res.status(500).json({
    "message":"internal server error"
  })
}
}

module.exports.showOne=async(req,res)=>{
  try {
    const {id}=req.params
    const notes=await Notes.findById(id)
    res.status(200).json({
      "message":"send succesfully"
    })
  } catch (error) {
    console.log("internal server error");
    
  }
}