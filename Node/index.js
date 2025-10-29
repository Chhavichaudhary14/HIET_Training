const express = require('express');
const mongosse = require('mongosse');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

//default route
app.get('/', (req, res) => {
    res.send(' College Student Managment API is runing... ');
});

//Mongo DB connection
mongosse.connect(process.env.MONGO_URI, {
        useNewUr1Parser: true;
        useUnifiedTopology: true;
    })
    .then(() => console.log('right MongoDB connected'))
    .catch(err => console.log('wrong MongoDB connection error:'
        err));

// start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server runing on port ${PORT}'));