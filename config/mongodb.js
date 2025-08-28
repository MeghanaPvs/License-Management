const mongoose = require('mongoose')

async function connectMongoDb(){
    try {
        await mongoose.connect(process.env.MONGODBCONNECTIONSTRING)
        console.log('Connected to monogdb')
        return {"message":"Successfully connected to MongoDb"}
    } catch (error) {
        console.log('Unable to connect to mongodb')
        
    }
}

module.exports=connectMongoDb