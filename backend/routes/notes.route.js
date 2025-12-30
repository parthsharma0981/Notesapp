const express=require('express')
const router=express.Router()
const {CreateNotes, showNotes, deleteNotes, EditNotes, showOne} =require('../controller/notes.controller')

router.post('/create',CreateNotes)
router.get('/show',showNotes)
router.delete('/delete/:id',deleteNotes)
router.put('/edit/:id',EditNotes)
router.get('/show/:id',showOne)






module.exports=router


