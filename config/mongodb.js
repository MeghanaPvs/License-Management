const mongoose = require('mongoose')

async function connectMongoDb(dbName){
    try {
        await mongoose.connect(`${process.env.MONGODBCONNECTIONSTRING}${process.env.LICENSEDB}?retryWrites=true&w=majority&appName=Cluster0`)
        console.log('Connected to monogdb')
        return {"message":"Successfully connected to MongoDb"}
    } catch (error) {
        console.log('Unable to connect to mongodb')
        
    }
}

module.exports=connectMongoDb