const moment = require('moment');

const licenseRequestSchema = require('../models/reqLicenseSchema')
async function licenserController(userData){
    try {
        if(!userData){
            return {status:400,message:"License details are required"}

        }
        //CHECK IF USER ALREADY CONTAINS SAME LICENSE THEY REQUESTED FOR:
        const existingLicense = await licenseRequestSchema.findOne({
            email:userData.email,
            licenseName:userData.licenseName,
            licenseType:userData.licenseType,
            status:"active"//we will fetch if status is active
        })
        if(existingLicense){
            console.log('existingLicense Details are :: ',existingLicense._doc)
            return {licensekey: existingLicense._doc.licenseKey,expiryDate: existingLicense._doc.expiryDate,message:`License exists for the requested license : ${existingLicense._doc.licenseName}`}
        }

        //IF THERE IS NO EXISTING LINCENSE THEN CREATE THE RECORD INTO DB
        //set the expiry to 180 days from current date
        userData.expiryDate = moment().add(180, 'days').format('DD-MM-YYYY');
        //set the licence key as random for now
        if(userData.licenseName.toLowerCase() === 'aws'){
            userData.licenseKey='aws'+Date.now()
        }
        if(userData.licenseName.toLowerCase() === 'gcp'){
            userData.licenseKey='gcp'+Date.now()
        }
        const userDetails = new licenseRequestSchema(userData)
        await userDetails.save()
        console.log('userDetails saved...',userDetails)
        return {status:200,message:"License details are added successfully"}
        
    } catch (error) {
        return {status:500,message:"Error in creating the license request",error:error}
        
    }
}

module.exports = licenserController