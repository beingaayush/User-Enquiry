const mongoose = require('mongoose');
// let schema = ;

let enquirySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },    
    email:{
        type:String,
        required:true,
        unique:true
    },  
    message:{
        type:String,
        required:true
    }
})

let enquiryModel = mongoose.model('Enquiry', enquirySchema);
module.exports = enquiryModel;