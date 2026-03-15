import MetricCard      from './MetricCard';
import PolicyControls  from './PolicyControls';
import PopulationChart from './PopulationChart';
import EconomyChart    from './EconomyChart';
import LiveTicker      from './LiveTicker';
import { useSimStore } from '../store/simulationStore';
import { useSimulation } from '../hooks/useSimulation';

const CARDS = [
  { key: 'population',    label: 'Population',     icon: '👥', unit: '',  color: '#a78bfa' },
  { key: 'gdpPerCapita',  label: 'GDP/Capita',     icon: '💵', unit: '$', color: '#10b981' },
  { key: 'crimeRate',     label: 'Crime Rate',     icon: '🚔', unit: '/k',color: '#f87171' },
  { key: 'happiness',     label: 'Happiness',      icon: '😊', unit: '%', color: '#fbbf24' },
  { key: 'unemployment',  label: 'Unemployment',   icon: '📉', unit: '%', color: '#fb923c' },
  { key: 'lifeExpectancy',label: 'Life Expectancy',icon: '❤️', unit: 'yr',color: '#34d399' },
];

export default function Dashboard() {
  const { metrics, tick, connected, roomId, setRoomId } = useSimStore();
  const history = useSimStore(s => s.history);
  useSimulation(roomId);

  const prev = history[history.length - 2] || {};

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Policy Impact Simulator</h1>
          <p className="text-gray-500 text-xs mt-0.5">Tick #{tick} · {connected ? '🟢 Live' : '🔴 Disconnected'}</p>
        </div>
        <button onClick={() => setRoomId(null)} className="text-xs text-gray-500 hover:text-white border border-gray-700 rounded-lg px-3 py-1.5 transition-colors">
          ← Rooms
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left: Policy Controls */}
        <div className="xl:col-span-1 space-y-6">
          <PolicyControls />
          <LiveTicker />
        </div>

        {/* Right: Metrics + Charts */}
        <div className="xl:col-span-3 space-y-6">
          {/* Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {CARDS.map(({ key, label, icon, unit, color }) => (
              <MetricCard
                key={key} label={label} icon={icon} unit={unit} color={color}
                value={metrics[key]} delta={metrics[key] - (prev[key] || metrics[key])}
              />
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PopulationChart />
            <EconomyChart />
          </div>
        </div>
      </div>
    </div>
  );
}