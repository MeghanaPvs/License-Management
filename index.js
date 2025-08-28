// index.js
const express = require('express');
require('dotenv').config()

const connectMongoDb = require('./config/mongodb')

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
app.listen(process.env.PORT || 3000, () =>
  console.log('Express API listening on http://localhost:3000')
);
