import RoomLobby  from './components/RoomLobby';
import Dashboard  from './components/Dashboard';
import { useSimStore } from './store/simulationStore';

export default function App() {
  const roomId = useSimStore((s) => s.roomId);
  return roomId ? <Dashboard /> : <RoomLobby />;
}