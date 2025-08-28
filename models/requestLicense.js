const mongoose = require('mongoose')

const licenseRequestSchema = new mongoose.Schema({
    "userId":{
        type:string,
        required:true
    },
     "licenseType":{
        type:string,
        required:true,
        enum: ["Free", "Paid"],
    },
     "status":{
        type:string,
         default: "pending", //once done it can be updated to approved/Rejected
    },
     "requestedAt":{
        type:Date,
        default:Date.now
    },
     "updatedAt":{
       type: Date,
       default:Date.now
    }
})

module.exports = mongoose.model('LicenseRequestSchema',licenseRequestSchema)