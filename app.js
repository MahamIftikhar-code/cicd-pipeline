const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Excuse me, I\'m from the CI/CD Pipeline!');
});

module.exports = app;