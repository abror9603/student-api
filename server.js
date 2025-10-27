const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const morgan = require('morgan')
const errorHandler = require('./middlewares/error')
// env configuration
dotenv.config();

connectDB();

const app = express();

// middleware for json file
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// middleware for other links
app.use(cors());

if(process.env.NODE_ENV == 'development'){
    app.use(morgan('dev'))
}

// api route
app.use('/api/v1/students', require('./routes/student.route'))

// error middlware
app.use(errorHandler)

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Server running on PORT: ${port}`);
});
