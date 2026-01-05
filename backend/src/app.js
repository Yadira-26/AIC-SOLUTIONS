const express = require('express');
const cors = require('cors');
const exampleRoutes = require('./routes/routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/example', exampleRoutes);

module.exports = app;
