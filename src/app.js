const express = require('express');

const app = express();

const routes = require('./routes');
const config = require('./config');

app.use(express.json());
app.use(express.urlencoded());

app.use('/api', routes);
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});

module.exports = app;