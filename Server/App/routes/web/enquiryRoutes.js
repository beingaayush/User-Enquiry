let express = require('express');
const { enquiryInsert, enquiryView, enquiryDelete, enquirySingle, enquiryUpdate } = require('../../controllers/enquiryController');
let enquiryRoutes = express.Router();

enquiryRoutes.post('/insert', enquiryInsert)
enquiryRoutes.get('/view', enquiryView)
enquiryRoutes.delete('/delete/:id', enquiryDelete)
enquiryRoutes.get('/single/:id', enquirySingle)
enquiryRoutes.put('/update/:id', enquiryUpdate)

module.exports = enquiryRoutes;