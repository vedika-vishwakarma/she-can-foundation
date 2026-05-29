const Form = require("../models/Form");

const submitForm = async(req,res)=>{

  try{

    const {name,email,message} = req.body;

    const newForm = new Form({
      name,
      email,
      message
    });

    await newForm.save();

    res.status(201).json({
      success:true,
      message:"Form Submitted Successfully 🚀"
    });

  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};

const getForms = async(req,res)=>{

  const forms = await Form.find();

  res.json(forms);

};

module.exports = {
  submitForm,
  getForms
};