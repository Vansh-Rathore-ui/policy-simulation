import { create } from 'zustand';

export const useSimStore = create((set) => ({
  metrics: {
    population: 100000, gdpPerCapita: 35000, crimeRate: 30,
    happiness: 60, unemployment: 8, lifeExpectancy: 72, literacyRate: 80,
  },
  policies: {
    taxRate: 25, healthcareFunding: 50, educationFunding: 50, policeFunding: 40,
  },
  history: [],      // last 30 ticks for sparklines
  tick: 0,
  connected: false,
  roomId: null,

  setMetrics: (metrics) => set((s) => ({
    metrics,
    history: [...s.history.slice(-29), { tick: s.tick, ...metrics }],
  })),
  setPolicies: (policies) => set({ policies }),
  setTick: (tick) => set({ tick }),
  setConnected: (connected) => set({ connected }),
  setRoomId: (roomId) => set({ roomId }),
}));