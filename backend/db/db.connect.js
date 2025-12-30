const mongoose=require('mongoose')

const connectDb=async ()=>{
    try {
        const connect=await mongoose.connect(process.env.MONGODb_URL)
        console.log('Mongo Db connected');
        
    } catch (error) {
        console.error('connection is failed')
        process.exit(1);
    }
}

module.exports=connectDb;