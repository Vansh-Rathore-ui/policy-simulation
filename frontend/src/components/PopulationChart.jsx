import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useSimStore } from '../store/simulationStore';

export default function PopulationChart() {
  const history = useSimStore((s) => s.history);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4">Population Trends</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="tick" tick={{ fontSize: 10, fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
            labelStyle={{ color: '#9ca3af' }}
          />
          <Line type="monotone" dataKey="happiness"    stroke="#6366f1" dot={false} strokeWidth={2} name="Happiness" />
          <Line type="monotone" dataKey="unemployment" stroke="#f59e0b" dot={false} strokeWidth={2} name="Unemployment%" />
          <Line type="monotone" dataKey="crimeRate"    stroke="#ef4444" dot={false} strokeWidth={2} name="Crime Rate" />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-3 text-[11px]">
        {[['#6366f1','Happiness'],['#f59e0b','Unemployment'],['#ef4444','Crime Rate']].map(([c,l]) => (
          <span key={l} className="flex items-center gap-1.5 text-gray-400">
            <span className="w-2 h-2 rounded-full" style={{ background: c }} />{l}
          </span>
        ))}
      </div>
    </div>
  );
}