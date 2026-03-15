import Room from '../models/Room.js';
import { SimulationEngine } from '../engine/SimulationEngine.js';

let engine;

export function initSocketHandlers(io) {
  engine = new SimulationEngine(io);

  io.on('connection', (socket) => {
    console.log(`[Socket] Connected: ${socket.id}`);

    // ── Join a room ──────────────────────────────────────────
    socket.on('room:join', async ({ roomId }) => {
      socket.join(roomId);
      engine.startRoom(roomId);

      const room = await Room.findById(roomId);
      if (room) socket.emit('simulation:state', { tick: room.tick, metrics: room.metrics, policies: room.policies });
    });

    // ── Leave a room ─────────────────────────────────────────
    socket.on('room:leave', ({ roomId }) => {
      socket.leave(roomId);
      const members = io.sockets.adapter.rooms.get(roomId);
      if (!members || members.size === 0) engine.stopRoom(roomId);
    });

    // ── Policy update ─────────────────────────────────────────
    socket.on('policy:update', async ({ roomId, policies }) => {
      await Room.findByIdAndUpdate(roomId, { policies, updatedAt: new Date() });
      io.to(roomId).emit('policy:changed', { policies, changedBy: socket.id });
    });

    socket.on('disconnect', () => {
      console.log(`[Socket] Disconnected: ${socket.id}`);
    });
  });
}