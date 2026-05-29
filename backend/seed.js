const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Delete existing admin user
    await User.deleteOne({ email: "admin@gmail.com" });
    console.log("Deleted existing admin@gmail.com");

    // Create new admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    const adminUser = new User({
      email: "admin@gmail.com",
      password: hashedPassword
    });

    await adminUser.save();
    console.log("Admin user created successfully");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin123");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

seedAdmin();
