import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useSimStore } from '../store/simulationStore';

export default function EconomyChart() {
  const history = useSimStore((s) => s.history);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4">GDP per Capita</h3>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={history}>
          <defs>
            <linearGradient id="gdpGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <XAxis dataKey="tick" tick={{ fontSize: 10, fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8 }}
            formatter={(v) => [`$${v.toLocaleString()}`, 'GDP/Capita']}
          />
          <Area type="monotone" dataKey="gdpPerCapita" stroke="#10b981" fill="url(#gdpGrad)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}