import { useEffect, useRef, useState } from 'react';
import { useSimStore } from '../store/simulationStore';

const EVENTS = [
  (m) => m.crimeRate > 60  && '🚨 Crime surge — police resources overwhelmed',
  (m) => m.crimeRate < 10  && '✅ Historic low crime rate recorded',
  (m) => m.happiness > 85  && '🎉 Population morale is exceptionally high',
  (m) => m.happiness < 30  && '⚠️ Civil unrest rising — happiness critical',
  (m) => m.unemployment > 20 && '📉 Unemployment crisis — protests reported',
  (m) => m.unemployment < 3  && '📈 Full employment achieved',
  (m) => m.gdpPerCapita > 80000 && '💎 Economy booming — GDP milestone reached',
  (m) => m.literacyRate > 95 && '📚 Near-universal literacy achieved',
];

export default function LiveTicker() {
  const metrics = useSimStore((s) => s.metrics);
  const tick    = useSimStore((s) => s.tick);
  const [feed, setFeed] = useState([]);
  const ref = useRef();

  useEffect(() => {
    const triggered = EVENTS.map(fn => fn(metrics)).filter(Boolean);
    if (triggered.length) {
      setFeed((f) => [
        { id: tick, msgs: triggered, time: new Date().toLocaleTimeString() },
        ...f.slice(0, 19),
      ]);
    }
  }, [tick]);

  return (
    <div ref={ref} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 max-h-64 overflow-y-auto">
      <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-3">Live Events</h3>
      {feed.length === 0 && <p className="text-gray-600 text-sm">Waiting for events…</p>}
      {feed.map(({ id, msgs, time }) => (
        <div key={id} className="mb-2">
          {msgs.map((msg, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-gray-300 py-1 border-b border-gray-800">
              <span className="text-gray-600 text-xs font-mono mt-0.5">{time}</span>
              <span>{msg}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}