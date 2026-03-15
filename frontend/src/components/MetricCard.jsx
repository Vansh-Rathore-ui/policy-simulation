export default function MetricCard({ label, value, unit = '', icon, delta, color = '#6366f1' }) {
  const isUp = delta > 0;
  const isGood = (label === 'Happiness' || label === 'GDP/Capita' || label === 'Life Expectancy' || label === 'Literacy')
    ? isUp : !isUp;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 uppercase tracking-wider">{icon} {label}</span>
        {delta !== undefined && (
          <span className={`text-xs font-mono ${isGood ? 'text-emerald-400' : 'text-red-400'}`}>
            {isUp ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}{unit}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold font-mono" style={{ color }}>
        {typeof value === 'number' ? value.toLocaleString(undefined, { maximumFractionDigits: 1 }) : value}
        <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>
      </div>
    </div>
  );
}