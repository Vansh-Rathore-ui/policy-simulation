import socket from '../socket';
import { useSimStore } from '../store/simulationStore';

const POLICIES = [
  { key: 'taxRate',           label: 'Tax Rate',            icon: '💰', color: '#f59e0b' },
  { key: 'healthcareFunding', label: 'Healthcare Funding',  icon: '🏥', color: '#10b981' },
  { key: 'educationFunding',  label: 'Education Funding',   icon: '📚', color: '#6366f1' },
  { key: 'policeFunding',     label: 'Police Funding',      icon: '🛡️', color: '#3b82f6' },
];

export default function PolicyControls() {
  const { policies, roomId, setPolicies } = useSimStore();

  const handleChange = (key, value) => {
    const updated = { ...policies, [key]: Number(value) };
    setPolicies(updated);
    socket.emit('policy:update', { roomId, policies: updated });
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 space-y-5">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Policy Controls</h2>
      {POLICIES.map(({ key, label, icon, color }) => (
        <div key={key}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-gray-300">{icon} {label}</span>
            <span className="text-sm font-mono font-bold" style={{ color }}>{policies[key]}%</span>
          </div>
          <input
            type="range" min="0" max="100" value={policies[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ accentColor: color }}
          />
          <div className="flex justify-between text-[10px] text-gray-600 mt-0.5">
            <span>0%</span><span>50%</span><span>100%</span>
          </div>
        </div>
      ))}
    </div>
  );
}
