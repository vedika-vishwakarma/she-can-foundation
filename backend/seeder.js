const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
.then(async()=>{

  console.log("MongoDB Connected");

  const existingAdmin = await User.findOne({
    email:"admin@gmail.com"
  });

  if(existingAdmin){

    console.log("Admin Already Exists");

    process.exit();

  }

  const hashedPassword = await bcrypt.hash(
    "admin123",
    10
  );

  await User.create({
    email:"admin@gmail.com",
    password:hashedPassword
  });

  console.log("Admin Created Successfully");

  process.exit();

});