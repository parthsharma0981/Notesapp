const express=require('express')
const dotenv=require('dotenv')
dotenv.config()
const connectDb=require('./db/db.connect')
const notesRoute=require('./routes/notes.route')
const cors=require('cors')
const cookieParser = require('cookie-parser')


const app=express()
const Port=process.env.PORT
app.use(cors())
app.use(express.json());
app.use(cookieParser())



app.get('/',(req,res)=>{
    res.send("server is live");
})
app.use('/notes',notesRoute)

app.listen(Port,async ()=>{
    console.log('chl raha h '+Port);
    await connectDb()
})