import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Activity, Cpu, Zap, TrendingUp, Clock, Target, RefreshCw, Download } from 'lucide-react';
import Container from '../components/layout/Container';
import StatCard from '../components/analytics/StatCard';
import FrequencyChart from '../components/analytics/FrequencyChart';
import Skeleton from '../components/common/Skeleton';
import { useApp } from '../context/AppContext';
import { useCamera } from '../context/CameraContext';
import apiService from '../services/api';

export const AnalyticsDashboard = () => {
  const { predictionHistory, wordsFormedCount } = useApp();
  const { fps, latencyMs } = useCamera();
  const [apiAnalytics, setApiAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(null);

  const fetchAnalytics = async () => {
    try {
      const res = await apiService.getAnalyticsSummary();
      setApiAnalytics(res);
      setLastRefresh(new Date().toLocaleTimeString());
    } catch (e) { /* offline */ }
    setLoading(false);
  };

  useEffect(() => {
    fetchAnalytics();
    const t = setInterval(fetchAnalytics, 10000);
    return () => clearInterval(t);
  }, []);

  // Derived stats from local history
  const total = predictionHistory.length;
  const avgConf = total > 0
    ? ((predictionHistory.reduce((s, p) => s + (p.confidence || 0), 0) / total) * 100).toFixed(1)
    : '0.0';

  const freq = {};
  predictionHistory.forEach(p => {
    if (p.label && p.label !== 'nothing') freq[p.label] = (freq[p.label] || 0) + 1;
  });
  const topLetter = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0] || '—';
  const freqData = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([label, count]) => ({ label, count }));

  return (
    <Container className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2">
            <BarChart2 className="w-3.5 h-3.5 text-brand-400" />
            Platform Analytics
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100">
            Analytics <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-sm text-slate-400">
            Session stats, prediction metrics, and backend telemetry.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastRefresh && <span className="text-xs text-slate-500 font-mono">Updated {lastRefresh}</span>}
          <button
            onClick={fetchAnalytics}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />Refresh
          </button>
        </div>
      </div>

      {/* Top Stat Cards */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Target} label="Total Predictions" value={total} color="brand" suffix="" />
          <StatCard icon={TrendingUp} label="Avg Confidence" value={`${avgConf}%`} color="emerald" suffix="" />
          <StatCard icon={Activity} label="Words Formed" value={wordsFormedCount || 0} color="cyan" suffix="" />
          <StatCard icon={Zap} label="Top Letter" value={topLetter} color="violet" suffix="" />
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Frequency Chart */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800/60 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3">
            <BarChart2 className="w-4 h-4 text-brand-400" />
            <span className="text-sm font-bold text-slate-100">Letter Frequency</span>
          </div>
          {freqData.length > 0
            ? <FrequencyChart data={freqData} />
            : <div className="h-48 flex items-center justify-center text-sm text-slate-500">
                Start the live camera to collect prediction data.
              </div>
          }
        </div>

        {/* Backend Telemetry */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800/60 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3">
            <Cpu className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-bold text-slate-100">Backend Telemetry</span>
            <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full border ${
              apiAnalytics ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' : 'bg-rose-500/10 border-rose-500/25 text-rose-400'
            }`}>
              {apiAnalytics ? 'Live' : 'Offline'}
            </span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Server Uptime', value: apiAnalytics?.uptime_seconds ? `${Math.round(apiAnalytics.uptime_seconds / 60)}m` : '—', icon: Clock, color: 'text-cyan-400' },
              { label: 'API FPS (server)', value: apiAnalytics ? `${apiAnalytics.fps_estimate} FPS` : '—', icon: Zap, color: 'text-emerald-400' },
              { label: 'Client FPS (live)', value: `${fps || 0} FPS`, icon: Activity, color: 'text-brand-400' },
              { label: 'Client Latency', value: `${latencyMs || 0} ms`, icon: Activity, color: 'text-amber-400' },
              { label: 'Frames Processed', value: apiAnalytics?.total_frames_processed?.toLocaleString() || '—', icon: Target, color: 'text-violet-400' },
              { label: 'Model Classes', value: apiAnalytics?.model_classes || '29', icon: Cpu, color: 'text-rose-400' },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-900/50 border border-slate-800">
                <span className="flex items-center gap-2 text-slate-400">
                  <row.icon className={`w-3.5 h-3.5 ${row.color}`} />
                  {row.label}
                </span>
                <span className={`font-mono font-bold ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/60 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold text-slate-100">Recent Predictions</span>
          </div>
          <span className="text-xs text-slate-500">{Math.min(total, 10)} of {total}</span>
        </div>
        {predictionHistory.length === 0
          ? <p className="text-sm text-slate-500 text-center py-8">No predictions recorded yet. Start the live camera or upload an image.</p>
          : (
            <div className="space-y-2">
              {[...predictionHistory].reverse().slice(0, 10).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center font-black text-brand-300 text-sm">
                      {item.label?.toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200">{item.source || 'Live Camera'}</div>
                      <div className="text-slate-500">{item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : ''}</div>
                    </div>
                  </div>
                  <span className={`font-mono font-bold px-2 py-1 rounded-lg border text-[11px] ${
                    (item.confidence || 0) >= 0.7
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                      : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
                  }`}>
                    {item.confidencePercentage || `${Math.round((item.confidence || 0) * 100)}%`}
                  </span>
                </motion.div>
              ))}
            </div>
          )
        }
      </div>
    </Container>
  );
};

export default AnalyticsDashboard;
