let express = require('express');
let app = express();
app.use(express.json())
let mongoose = require('mongoose');
require('dotenv').config()
let cors = require('cors');
app.use(cors())
const enquiryRoutes = require('./App/routes/web/enquiryRoutes');


//connecting to mongodb
mongoose.connect(process.env.DBURL).then(() => {
    console.log("Connected to MongoDb")
    app.listen(process.env.PORT || 8000)
    console.log("Running on server")
}).catch((error) => {
    console.log(error)
})


// routes
app.use('/api/website/enquiry', enquiryRoutes)