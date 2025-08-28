// index.js
const express = require('express');
const app = express();

app.use(express.json());

// Test route for Postman
app.get('/test', (req, res) => {
  res.status(200).json({ 'message':'Test API is up & running' });
});

app.listen(process.env.PORT || 3000, () =>
  console.log('Express API listening on http://localhost:3000')
);
