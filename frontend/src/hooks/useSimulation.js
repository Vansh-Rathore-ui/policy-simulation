import { useEffect } from 'react';
import socket from '../socket';
import { useSimStore } from '../store/simulationStore';

export function useSimulation(roomId) {
  const { setMetrics, setPolicies, setTick, setConnected } = useSimStore();

  useEffect(() => {
    if (!roomId) return;

    socket.connect();
    socket.emit('room:join', { roomId });
    setConnected(true);

    socket.on('simulation:state', ({ tick, metrics, policies }) => {
      setTick(tick);
      setMetrics(metrics);
      setPolicies(policies);
    });

    socket.on('simulation:tick', ({ tick, metrics, policies }) => {
      setTick(tick);
      setMetrics(metrics);
      setPolicies(policies);
    });

    socket.on('policy:changed', ({ policies }) => {
      setPolicies(policies);
    });

    return () => {
      socket.emit('room:leave', { roomId });
      socket.off('simulation:state');
      socket.off('simulation:tick');
      socket.off('policy:changed');
      socket.disconnect();
      setConnected(false);
    };
  }, [roomId]);
}