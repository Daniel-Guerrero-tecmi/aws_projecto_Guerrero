const { port, host } = require('./config');

const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');

const userRouter = require('./src/rouer/userRouter')

app.use(cors());
app.use(bodyParser.json({ "limit": "100mb" }));
app.use(morgan('test'));

app.all('/{*splat}', function (req, res, next) => {

})
