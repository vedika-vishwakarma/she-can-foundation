const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async(req,res)=>{

  try{

    const {email,password} = req.body;

    const existingUser = await User.findOne({email});

    if(existingUser){

      return res.status(400).json({
        message:"User already exists"
      });

    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      email,
      password:hashedPassword
    });

    await newUser.save();

    res.status(201).json({
      message:"User registered successfully"
    });

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};

const login = async(req,res)=>{

  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){

      return res.status(400).json({
        message:"User not found"
      });

    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if(!isMatch){

      return res.status(400).json({
        message:"Invalid Credentials"
      });

    }

    const token = jwt.sign(
      {id:user._id},
      "secretkey",
      {expiresIn:"7d"}
    );

    res.json({
      token
    });

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};

module.exports = {
  register,
  login
};