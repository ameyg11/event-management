// server/controllers/eventController.js
const Event = require('../models/Event');


const getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate('organizer', 'name email');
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

module.exports = { getEvents, createEvent, rsvpEvent };