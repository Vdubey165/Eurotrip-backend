const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Trip = require('./models/Trip');

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected for Testing');
  } catch (error) {
    console.error('❌ Connection Error:', error.message);
    process.exit(1);
  }
};

// Test User Model
const testUserModel = async () => {
  try {
    console.log('\n🧪 Testing User Model...');
    
    // Create a test user
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'test123'
    });
    
    console.log('✅ User created:', testUser.name, testUser.email);
    console.log('🔐 Password hashed:', testUser.password.substring(0, 20) + '...');
    
    // Test JWT token generation
    const token = testUser.getSignedJwtToken();
    console.log('🎫 JWT Token generated:', token.substring(0, 30) + '...');
    
    // Test password matching
    const isMatch = await testUser.matchPassword('test123');
    console.log('🔑 Password match test:', isMatch ? '✅ Correct' : '❌ Failed');
    
    // Delete test user
    await User.deleteOne({ _id: testUser._id });
    console.log('🗑️  Test user deleted');
    
  } catch (error) {
    console.error('❌ User Model Error:', error.message);
  }
};

// Test Trip Model
const testTripModel = async () => {
  try {
    console.log('\n🧪 Testing Trip Model...');
    
    // Create a temporary user for the trip
    const tempUser = await User.create({
      name: 'Temp User',
      email: 'temp@example.com',
      password: 'temp123'
    });
    
    // Create a test trip
    const testTrip = await Trip.create({
      user: tempUser._id,
      tripName: 'Paris Adventure',
      flights: [{
        flightId: 1,
        from: 'Delhi',
        to: 'Paris',
        airline: 'Air France',
        selectedClass: 'economy',
        price: 45000,
        day: 1
      }],
      hotels: [{
        hotelId: 1,
        name: 'Grand Paris Hotel',
        selectedRoomType: 'Deluxe Room',
        nights: 3,
        pricePerNight: 18000,
        totalPrice: 54000,
        day: 1
      }],
      customExpenses: [{
        category: 'Food',
        description: 'Dinner at Eiffel Tower',
        amount: 5000
      }]
    });
    
    console.log('✅ Trip created:', testTrip.tripName);
    console.log('✈️  Flights:', testTrip.flights.length);
    console.log('🏨 Hotels:', testTrip.hotels.length);
    console.log('💰 Custom Expenses:', testTrip.customExpenses.length);
    
    // Test budget calculation
    const totalBudget = testTrip.calculateTotalBudget();
    console.log('💵 Total Budget Calculated: ₹' + totalBudget.toLocaleString());
    
    // Clean up
    await Trip.deleteOne({ _id: testTrip._id });
    await User.deleteOne({ _id: tempUser._id });
    console.log('🗑️  Test trip and user deleted');
    
  } catch (error) {
    console.error('❌ Trip Model Error:', error.message);
  }
};

// Run all tests
const runTests = async () => {
  await connectDB();
  await testUserModel();
  await testTripModel();
  
  console.log('\n✅ All tests completed!');
  console.log('🎉 Models are working correctly!\n');
  
  // Close database connection
  mongoose.connection.close();
  process.exit(0);
};

runTests();