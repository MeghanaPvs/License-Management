const mongoose = require('mongoose')

const licenseRequestSchema = new mongoose.Schema({
    "email":{
        type:String,
        required:true
    },
    "licenseKey": { 
        type: String, 
        required: true, 
        unique: true 
    }, // unique license
    "licenseName": { 
        type: String, 
        required: true 
    }, // AWS, GCP
     "licenseType":{
        type:String,
        required:true,
        enum: ["Free", "Paid"],
    },
     "status":{
        type:String,
         default: "active", //can also be updated to Revoked/expired
    },
    "expiryDate": { 
        type: String 
    }, //setting the expiry date as 180 days from the time user requested -- for all licenses
     "requestedAt":{
        type:Date,
        default:Date.now
    },
     "updatedAt":{
       type: Date,
       default:Date.now
    }
})

module.exports = mongoose.model(process.env.LICENSESCHEMA,licenseRequestSchema)