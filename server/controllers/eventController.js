// server/controllers/eventController.js
const Event = require('../models/Event');


// server/controllers/eventController.js

const getEvents = async (req, res) => {
  try {
    const { search, date } = req.query;
    
    // Build the query object
    let query = {};
    
    // Search by Title (Case insensitive regex)
    if (search) {
      query.title = { $regex: search, $options: 'i' }; 
    }
    
    // Filter by Date (Events happening after the selected date)
    if (date) {
      query.date = { $gte: new Date(date) };
    }

    const events = await Event.find(query).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  const { title, description, date, location, capacity } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: 'Please upload an image' });
  }

  try {
    const event = await Event.create({
      title,
      description,
      date,
      location,
      capacity,
      image: `/uploads/${req.file.filename}`, 
      organizer: req.user._id, 
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const rsvpEvent = async (req, res) => {
  const eventId = req.params.id;
  const userId = req.user._id;

  try {
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.attendees.includes(userId)) {
      return res.status(400).json({ message: 'You have already RSVPd to this event' });
    }


    const updatedEvent = await Event.findOneAndUpdate(
      { 
        _id: eventId, 
        $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } 
      },
      { 
        $push: { attendees: userId } 
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private (Owner only)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // STRICT CHECK: Ensure the user trying to delete is the organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this event' });
    }

    await event.deleteOne();
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private (Owner only)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // STRICT CHECK: Ensure the user trying to edit is the organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to edit this event' });
    }

    // Update fields (excluding image for simplicity in this snippet)
    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.date = req.body.date || event.date;
    event.location = req.body.location || event.location;
    event.capacity = req.body.capacity || event.capacity;

    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's created and attending events
// @route   GET /api/events/myevents
// @access  Private
const getMyEvents = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Find events created by this user
    const createdEvents = await Event.find({ organizer: userId });

    // 2. Find events where this user is in the 'attendees' list
    const attendingEvents = await Event.find({ attendees: userId })
      .populate('organizer', 'name');

    res.json({ createdEvents, attendingEvents });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update exports at the bottom
module.exports = { 
  getEvents, 
  createEvent, 
  rsvpEvent, 
  deleteEvent, 
  updateEvent,
  getMyEvents // <--- Add this
};