const express = require('express');
const app = express();

// Use process.env.PORT for deployment (important)
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World! Express is running ');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
