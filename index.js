// index.js
const express = require('express');
require('dotenv').config()

const connectMongoDb = require('./config/mongodb')//to connect to db
const licenserController = require('./controllers/requestLicenseController') //to add license of a customer

const app = express();

app.use(express.json());

// Test route for Postman
app.get('/test', (req, res) => {
  res.status(200).json({ 'message':'Test API is up & running' });
});


//CONNECTION TO MONGODB:
app.get('/connectMongoDb',async(req,res)=>{
  const mongoConnResp= await connectMongoDb()
  res.status(200).send(mongoConnResp.message)
})

//RREQUEST  i.e ADD LICENSE TO DB
app.post('/addlicense',async(req,res)=>{
  await connectMongoDb(process.env.LICENSEDB)
  const result = await licenserController(req.body)
  console.log('Request License info--',result)
  res.send(result)

})
app.listen(process.env.PORT || 3000, () =>
  console.log('Express API listening on http://localhost:3000')
);
