const express = require('express');
const router = express.Router();
const {
  createTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip
} = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// Routes
router.route('/')
  .post(createTrip)      // POST /api/trips - Create new trip
  .get(getTrips);        // GET /api/trips - Get all user trips

router.route('/:id')
  .get(getTrip)          // GET /api/trips/:id - Get single trip
  .put(updateTrip)       // PUT /api/trips/:id - Update trip
  .delete(deleteTrip);   // DELETE /api/trips/:id - Delete trip

module.exports = router;