import { useState, useEffect } from 'react';
import { useSimStore } from '../store/simulationStore';

export default function RoomLobby() {
  const setRoomId = useSimStore((s) => s.setRoomId);
  const [rooms, setRooms]     = useState([]);
  const [newName, setNewName] = useState('');
  const BASE = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000';

  useEffect(() => {
    fetch(`${BASE}/api/rooms`).then(r => r.json()).then(setRooms);
  }, []);

  const create = async () => {
    if (!newName.trim()) return;
    const res = await fetch(`${BASE}/api/rooms`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });
    const room = await res.json();
    setRooms(r => [room, ...r]);
    setNewName('');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-1">Policy Simulator</h1>
        <p className="text-gray-500 mb-8 text-sm">Join a simulation room or create a new one.</p>

        <div className="flex gap-2 mb-6">
          <input
            value={newName} onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && create()}
            placeholder="New room name…"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-indigo-500"
          />
          <button onClick={create} className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors">
            Create
          </button>
        </div>

        <div className="space-y-2">
          {rooms.map(room => (
            <button key={room._id} onClick={() => setRoomId(room._id)}
              className="w-full bg-gray-900 border border-gray-800 hover:border-indigo-500 rounded-xl px-4 py-3 flex justify-between items-center transition-all group">
              <span className="text-white font-medium group-hover:text-indigo-400 transition-colors">{room.name}</span>
              <span className="text-gray-600 text-xs">Tick {room.tick}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}