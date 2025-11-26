
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`💾 Connection Type: Local MongoDB`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error(`💡 Make sure MongoDB is running locally`);
    console.error(`   Run: net start MongoDB (Windows) or mongod (Mac/Linux)`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;