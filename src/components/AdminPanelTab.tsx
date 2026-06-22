import React from 'react';
import { Trash2 } from 'lucide-react';
import { dbStore } from '../data/dbStore';

interface AdminPanelTabProps {
  dbState: any;
  adminSelectedUserId: string;
  setAdminSelectedUserId: (val: string) => void;
  adminSkillsInput: string;
  setAdminSkillsInput: (val: string) => void;
  adminBioInput: string;
  setAdminBioInput: (val: string) => void;
  adminSaveMutate: () => void;
  adminRunScoreReset: () => void;
}

export const AdminPanelTab: React.FC<AdminPanelTabProps> = ({
  dbState,
  adminSelectedUserId,
  setAdminSelectedUserId,
  adminSkillsInput,
  setAdminSkillsInput,
  adminBioInput,
  setAdminBioInput,
  adminSaveMutate,
  adminRunScoreReset
}) => {
  return (
    <div id="content-admin" className="space-y-6">
      
      <div>
        <h3 className="text-xl font-extrabold text-white font-sans">System Admin Control & Audit Center (Demographics specs)</h3>
        <p className="text-xs text-slate-300 mt-1 font-sans">
          Manage register entries, view user activity reports, and check AdminLogs audits. Every action is strictly recorded to AdminLogs following Layer 5 security guidelines.
        </p>
      </div>

      {/* Dashboard counts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans">
        <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-500">System Launches</span>
          <span className="text-2xl font-black text-white block mt-1 font-mono">{dbState.appLaunchedCounter || 0} Runs</span>
        </div>
        <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-500">Traced Accounts</span>
          <span className="text-2xl font-black text-white block mt-1 font-mono">{dbState.users?.length || 0} Registries</span>
        </div>
        <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-500">Audit Logs written</span>
          <span className="text-2xl font-black text-white block mt-1 font-mono">{dbState.adminLogs?.length || 0} Rows</span>
        </div>
        <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-slate-500">Active Node Version</span>
          <span className="text-2xl font-black text-white block mt-1 font-mono">Expo SDK 54</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        
        {/* Select target user on administrative mutation panel span 6 */}
        <div className="md:col-span-6 bg-slate-900/50 border border-slate-800 rounded-2xl p-4 space-y-4">
          <span className="text-xs uppercase font-extrabold text-slate-400 block tracking-wide border-b border-slate-800 pb-2 font-sans">Administrative Mutator Panel</span>
          
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1 font-sans">Target Account Profile</label>
            <select
              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded focus:outline-none"
              value={adminSelectedUserId}
              onChange={e => {
                const uid = e.target.value;
                setAdminSelectedUserId(uid);
                const prof = dbState.profiles?.find((p: any) => p.user_id === uid);
                if (prof) {
                  setAdminSkillsInput(prof.skills?.join(', ') || '');
                  setAdminBioInput(prof.bio || '');
                }
              }}
            >
              {dbState.profiles?.map((p: any) => (
                <option key={p.user_id} value={p.user_id}>{p.display_name} ({p.nationality})</option>
              ))}
            </select>
          </div>

          <div className="space-y-3 font-sans">
            <div>
              <label className="text-[10.5px] text-slate-400 font-bold block mb-1">Force Rewrite Skills (Comma separatedTags)</label>
              <input
                type="text"
                className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded focus:border-blue-500 focus:outline-none"
                value={adminSkillsInput}
                onChange={e => setAdminSkillsInput(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10.5px] text-slate-400 font-bold block mb-1">Force Rewrite Personal Bio Statement</label>
              <textarea
                className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16 focus:border-blue-500 focus:outline-none"
                value={adminBioInput}
                onChange={e => setAdminBioInput(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2 flex-wrap pt-2 font-sans">
            <button
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all flex items-center gap-1 cursor-pointer"
              onClick={adminSaveMutate}
            >
              ⚡ Force Profile Rewrite
            </button>
            <button
              className="bg-rose-955 bg-rose-950 hover:bg-rose-900 border border-rose-500/20 text-rose-400 font-bold py-2 px-4 rounded-xl text-xs transition-all flex items-center gap-1 cursor-pointer"
              onClick={adminRunScoreReset}
            >
              <Trash2 className="w-3.5 h-3.5" />
              Truncate Game Highscores
            </button>
          </div>
        </div>

        {/* Audit Logs list panel span 6 */}
        <div className="md:col-span-6 bg-slate-950/80 p-4 border border-slate-800 rounded-2xl flex flex-col justify-between overflow-hidden max-h-[350px]">
          <div className="overflow-y-auto space-y-3 flex-1 select-text scrollbar-thin">
            <span className="text-xs uppercase font-extrabold text-slate-400 block tracking-wide border-b border-slate-800 pb-2 font-sans">Relational AdminLogs Trace</span>
            {(!dbState.adminLogs || dbState.adminLogs.length === 0) ? (
              <div className="text-center font-bold text-slate-500 py-10 text-xs text-slate-650 font-sans">No admin operations logs created.</div>
            ) : (
              dbState.adminLogs.map((item: any) => (
                <div key={item.log_id} className="bg-slate-900/60 border border-slate-850 p-2.5 rounded-xl space-y-1.5 hover:bg-slate-900">
                  <span className="text-[9px] uppercase font-black text-rose-400 block font-mono">Entry ID: log {item.log_id}</span>
                  <p className="text-slate-300 font-sans text-xs">
                    Admin <span className="font-bold text-white">{item.admin_name || 'Admin'}</span> executed action: <span className="font-mono bg-slate-950 px-1 rounded text-red-500">{item.action}</span> targeting user <span className="font-bold text-blue-400">{item.target_user_name || 'Target User'}</span>.
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 text-[9.5px] font-mono border-t border-slate-850 pt-1 text-slate-550">
                    <div className="truncate"><b>Old:</b> {item.old_value}</div>
                    <div className="truncate"><b>New:</b> {item.new_value}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
