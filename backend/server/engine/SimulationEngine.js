import Room from '../models/Room.js';
import { POLICY_WEIGHTS, METRIC_CLAMPS } from './policyEffects.js';

const TICK_INTERVAL_MS = 2500;

const clamp = (val, [min, max]) => Math.min(max, Math.max(min, val));

/**
 * Computes how each metric changes given current policies.
 * Policies are centred at 50 (neutral); deviation drives change.
 */
function computeDeltas(policies, metrics) {
  const deltas = {};

  for (const [policy, weight] of Object.entries(POLICY_WEIGHTS)) {
    const policyValue = policies?.[policy];
    if (policyValue === undefined) {
      console.warn(`[Engine] Missing policy value for ${policy}, using default 50`);
      continue;
    }
    
    const deviation = (policyValue - 50) / 50; // -1 … +1
    for (const [metric, factor] of Object.entries(weight)) {
      const metricValue = metrics?.[metric];
      if (metricValue === undefined) {
        console.warn(`[Engine] Missing metric value for ${metric}, skipping`);
        continue;
      }
      deltas[metric] = (deltas[metric] || 0) + deviation * factor * metricValue;
    }
  }

  // Small random noise for organic feel
  if (metrics) {
    for (const key of Object.keys(metrics)) {
      const metricValue = metrics[key];
      if (metricValue !== undefined) {
        deltas[key] = (deltas[key] || 0) + (Math.random() - 0.5) * 0.001 * metricValue;
      }
    }
  }

  return deltas;
}

export class SimulationEngine {
  constructor(io) {
    this.io = io;
    this.timers = new Map(); // roomId → intervalId
  }

  startRoom(roomId) {
    if (this.timers.has(roomId)) return;
    const timer = setInterval(() => this._tick(roomId), TICK_INTERVAL_MS);
    this.timers.set(roomId, timer);
    console.log(`[Engine] Started room ${roomId}`);
  }

  stopRoom(roomId) {
    const timer = this.timers.get(roomId);
    if (timer) {
      clearInterval(timer);
      this.timers.delete(roomId);
      console.log(`[Engine] Stopped room ${roomId}`);
    }
  }

  async _tick(roomId) {
    try {
      const room = await Room.findById(roomId);
      if (!room) return this.stopRoom(roomId);

      // Ensure policies and metrics exist
      if (!room.policies || !room.metrics) {
        console.warn(`[Engine] Room ${roomId} missing policies or metrics, skipping tick`);
        return;
      }

      const deltas = computeDeltas(room.policies, room.metrics);

      // Apply deltas and clamp
      for (const [key, delta] of Object.entries(deltas)) {
        if (room.metrics[key] !== undefined && METRIC_CLAMPS[key]) {
          room.metrics[key] = clamp(room.metrics[key] + delta, METRIC_CLAMPS[key]);
        }
      }

      room.tick += 1;
      room.updatedAt = new Date();
      await room.save();

      this.io.to(roomId).emit('simulation:tick', {
        tick:     room.tick,
        metrics:  room.metrics,
        policies: room.policies,
      });
    } catch (err) {
      console.error('[Engine] tick error:', err.message);
      // Don't stop the room on errors, just log and continue
    }
  }
}