import { Router } from 'express';
import Room from '../models/Room.js';

const router = Router();

// List rooms
router.get('/', async (req, res) => {
  const rooms = await Room.find({}, 'name tick updatedAt').sort('-updatedAt');
  res.json(rooms);
});

// Create room
router.post('/', async (req, res) => {
  try {
    const room = await Room.create({ name: req.body.name });
    res.status(201).json(room);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get single room
router.get('/:id', async (req, res) => {
  const room = await Room.findById(req.params.id);
  room ? res.json(room) : res.status(404).json({ error: 'Not found' });
});

export default router;