require('dotenv').config(); 
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  try {
    
    const connection = await mongoose.connect(uri);

    if (connection) {
      console.log("MongoDB Connected Successfully");
    }
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1); 
  }
};



