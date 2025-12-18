const express = require('express');
const router = express.Router();
const { 
  getEvents, 
  createEvent, 
  rsvpEvent, 
  deleteEvent, 
  updateEvent 
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getEvents);

router.post('/', protect, upload.single('image'), createEvent);

router.post('/:id/rsvp', protect, rsvpEvent);

router.delete('/:id', protect, deleteEvent);
router.put('/:id', protect, updateEvent);

module.exports = router;