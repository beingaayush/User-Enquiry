const enquiryModel = require("../models/enquiryModel");

let enquiryInsert = (req, res) => {
   let { name, email, phone, message } = req.body;
   let enquiry = new enquiryModel({
      name,
      email,
      phone,
      message
   })
   enquiry.save().then(() => {
      res.status(200).send({
         status: 1,
         message: "Enquiry Inserted"
      })
   }).catch((err) => {
      res.send({
         status: 0,
         message: "error occured",
         error: err.message
      })
   })
}


let enquiryView = async (req, res) => {
   let enquiry = await enquiryModel.find();
   res.send({
      status: 1,
      enquiry: enquiry

   })
}


let enquiryDelete = async (req, res) => {
   let enquiryId = req.params.id;
   let enquiry = await enquiryModel.deleteOne({ _id: enquiryId });

   res.send({
      status: 1,
      message: "Enquiry Deleted"
   })
}


let enquirySingle = async (req,res)=>{
   let enquiryId = req.params.id;
   let enquiry = await enquiryModel.findOne({_id:enquiryId});
   res.send({
      status:1,
      enquiry
   })

}


let enquiryUpdate = async (req,res)=>{
   let enquiryId = req.params.id;
   let { name, email, phone, message } = req.body;
   let updateObj ={
      name,
      email,
      phone,
      message
   };
   
   let updateRes = await enquiryModel.updateOne({_id:enquiryId},updateObj);
   res.send({
      status:1,
      message:"enquiry updated successfully",
      updateRes
   })

   
}





module.exports = { enquiryInsert, enquiryView, enquiryDelete, enquirySingle, enquiryUpdate };