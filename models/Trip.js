const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  // Link to user who created this trip
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Basic trip information
  tripName: {
    type: String,
    default: 'My Europe Trip',
    maxlength: [100, 'Trip name cannot exceed 100 characters']
  },
  destination: {
    type: String,
    default: 'Europe'
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  
  // Flights added to the trip
  flights: [{
    flightId: Number,
    from: String,
    to: String,
    airline: String,
    selectedClass: {
      type: String,
      enum: ['economy', 'business', 'first']
    },
    price: Number,
    duration: String,
    departure: String,
    arrival: String,
    date: String,
    day: Number
  }],
  
  // Hotels added to the trip
  hotels: [{
    hotelId: Number,
    name: String,
    location: String,
    city: String,
    country: String,
    selectedRoomType: String,
    nights: {
      type: Number,
      default: 1
    },
    guests: {
      type: Number,
      default: 1
    },
    pricePerNight: Number,
    totalPrice: Number,
    rating: Number,
    amenities: [String],
    day: Number
  }],
  
  // Destinations/Attractions added to the trip
  destinations: [{
    destinationId: Number,
    name: String,
    city: String,
    country: String,
    entryFee: Number,
    category: String,
    visitDuration: String,
    rating: Number,
    day: Number
  }],
  
  // Custom expenses added by user
  customExpenses: [{
    category: {
      type: String,
      enum: ['Food', 'Transport', 'Shopping', 'Entertainment', 'Other'],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Budget tracking
  totalBudget: {
    type: Number,
    default: 0
  },
  budgetLimit: {
    type: Number,
    default: 500000 // Default budget limit
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update 'updatedAt' before saving
TripSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Calculate total budget automatically (virtual method)
TripSchema.methods.calculateTotalBudget = function() {
  let total = 0;
  
  // Add flight costs
  this.flights.forEach(flight => {
    total += flight.price || 0;
  });
  
  // Add hotel costs
  this.hotels.forEach(hotel => {
    total += hotel.totalPrice || 0;
  });
  
  // Add destination entry fees
  this.destinations.forEach(dest => {
    total += dest.entryFee || 0;
  });
  
  // Add custom expenses
  this.customExpenses.forEach(expense => {
    total += expense.amount || 0;
  });
  
  this.totalBudget = total;
  return total;
};

module.exports = mongoose.model('Trip', TripSchema);