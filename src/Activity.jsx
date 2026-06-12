import React from 'react';
import { ShieldCheck, Activity as ActivityIcon, Server, AlertTriangle, Settings } from 'lucide-react';

export default function Activity({ activityData = [] }) {
  return (
    <div className="animate-slide-up space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-['Outfit',_sans-serif] font-bold text-white mb-3 text-glow">Activity Log</h1>
          <p className="text-slate-400 font-medium text-lg">Real-time audit trail of all system actions</p>
        </div>
      </div>
      <div className="space-y-4">
        {activityData.map((activity) => (
          <div key={activity.id} className="glass-card flex items-center justify-between p-6 rounded-3xl group">
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-2xl bg-slate-950/50 ${activity.color || 'text-emerald-400'} group-hover:rotate-12 transition-transform`}>
                <activity.icon size={24} />
              </div>
              <div>
                <p className="font-bold text-white text-lg leading-tight group-hover:text-indigo-400 transition-colors">{activity.action}</p>
                <p className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">{activity.user} • {activity.target}</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <p className="text-sm font-bold text-slate-400">{activity.time}</p>
              <span className="px-4 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500">
                {activity.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
