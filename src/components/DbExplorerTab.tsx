import React from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { dbStore } from '../data/dbStore';

interface DbExplorerTabProps {
  selectedTable: 'users' | 'profiles' | 'games' | 'gameScores' | 'chats' | 'plans' | 'notifications' | 'userActivities' | 'adminLogs';
  setSelectedTable: (table: 'users' | 'profiles' | 'games' | 'gameScores' | 'chats' | 'plans' | 'notifications' | 'userActivities' | 'adminLogs') => void;
  dbState: any;
}

export const DbExplorerTab: React.FC<DbExplorerTabProps> = ({
  selectedTable,
  setSelectedTable,
  dbState
}) => {
  return (
    <div id="content-db" className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h3 className="text-xl font-extrabold text-white font-sans">Live SQL Relational Tables</h3>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">Explore the contents of the 9 requested database SQL tables in real-time.</p>
        </div>
        <button
          className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl self-start cursor-pointer hover:text-white transition-all"
          onClick={() => {
            dbStore.resetSeed();
            alert('Database tables restored to default seed values.');
          }}
        >
          <RefreshCw className="w-3.5 h-3.5 text-blue-500" />
          Reset Tables Seed
        </button>
      </div>

      {/* Table selecting grid tab */}
      <div className="bg-slate-900/60 p-2 border border-slate-800 rounded-xl grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1 text-center font-mono text-[9.5px] font-bold text-slate-400">
        {(['users', 'profiles', 'games', 'gameScores', 'chats', 'plans', 'notifications', 'userActivities', 'adminLogs'] as const).map(tab => {
          const isSel = selectedTable === tab;
          return (
            <button
              key={tab}
              className={`py-1.5 rounded-lg transition-all cursor-pointer ${isSel ? 'bg-blue-600 text-white shadow-sm' : 'hover:text-white hover:bg-slate-950/40'}`}
              onClick={() => setSelectedTable(tab)}
            >
              {tab} ({dbState[tab]?.length || 0})
            </button>
          );
        })}
      </div>

      {/* Database Table view grid */}
      <div className="bg-slate-955 border border-slate-800 bg-slate-950/80 rounded-2xl overflow-hidden flex flex-col max-h-[350px]">
        <div className="overflow-x-auto select-text scrollbar-thin">
          
          {/* USERS TABLE */}
          {selectedTable === 'users' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">id (PK)</th>
                  <th className="p-3">email</th>
                  <th className="p-3">password_hash</th>
                  <th className="p-3">role</th>
                  <th className="p-3">login_count</th>
                  <th className="p-3">created_at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.users.map((row: any) => (
                  <tr key={row.id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-blue-400">{row.id}</td>
                    <td className="p-3 font-sans text-white">{row.email}</td>
                    <td className="p-3 text-slate-600 text-[10px] truncate max-w-[120px]">{row.password_hash}</td>
                    <td className="p-3">
                      <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-black uppercase ${row.role === 'admin' ? 'bg-amber-600/20 text-amber-500' : 'bg-slate-800 text-slate-400'}`}>
                        {row.role}
                      </span>
                    </td>
                    <td className="p-3 font-extrabold text-blue-300">{row.login_count}</td>
                    <td className="p-3 text-[10px] text-slate-500">{new Date(row.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* PROFILES TABLE */}
          {selectedTable === 'profiles' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">user_id (PK/FK)</th>
                  <th className="p-3">display_name</th>
                  <th className="p-3">nationality</th>
                  <th className="p-3">skills[]</th>
                  <th className="p-3">bio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.profiles.map((row: any) => (
                  <tr key={row.user_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-blue-400">{row.user_id}</td>
                    <td className="p-3 font-sans font-black text-white">{row.display_name}</td>
                    <td className="p-3 text-slate-200">🇹🇭 {row.nationality}</td>
                    <td className="p-3">
                      <div className="flex gap-1 flex-wrap">
                        {row.skills?.map((s: string, i: number) => (
                          <span key={i} className="bg-slate-800 text-[9px] px-1 py-0.5 rounded text-blue-400">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 font-sans text-slate-500 text-[10.5px] truncate max-w-[140px]">{row.bio || 'Empty bio'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* GAME TABLE */}
          {selectedTable === 'games' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">game_id (PK)</th>
                  <th className="p-3">game_name</th>
                  <th className="p-3">description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.games?.map((row: any) => (
                  <tr key={row.game_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-blue-400">{row.game_id}</td>
                    <td className="p-3 font-sans font-bold text-white">{row.game_name}</td>
                    <td className="p-3 font-sans text-slate-400">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* GAMESCORES TABLE */}
          {selectedTable === 'gameScores' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">score_id (PK)</th>
                  <th className="p-3">user_id (FK)</th>
                  <th className="p-3">game_id</th>
                  <th className="p-3">score</th>
                  <th className="p-3">level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.gameScores.map((row: any) => (
                  <tr key={row.score_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-slate-500">{row.score_id}</td>
                    <td className="p-3 text-blue-400">{row.user_id}</td>
                    <td className="p-3 text-slate-400">{row.game_id}</td>
                    <td className="p-3 font-extrabold text-emerald-400 font-mono">{row.score} pts</td>
                    <td className="p-3 font-bold text-blue-400 font-mono">lvl {row.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* CHATS TABLE */}
          {selectedTable === 'chats' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">message_id (PK)</th>
                  <th className="p-3">sender_id</th>
                  <th className="p-3">receiver_id</th>
                  <th className="p-3">message</th>
                  <th className="p-3">created_at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.chats.map((row: any) => (
                  <tr key={row.message_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-slate-500">{row.message_id}</td>
                    <td className="p-3 text-blue-400">{row.sender_id}</td>
                    <td className="p-3 text-slate-400">{row.receiver_id}</td>
                    <td className="p-3 font-sans text-white font-medium max-w-[200px] truncate">{row.message}</td>
                    <td className="p-3 text-[10px] text-slate-500">{new Date(row.created_at).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* PLANS TABLE */}
          {selectedTable === 'plans' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">plan_id (PK)</th>
                  <th className="p-3">user_id (FK)</th>
                  <th className="p-3">title</th>
                  <th className="p-3">description</th>
                  <th className="p-3">status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.plans.map((row: any) => (
                  <tr key={row.plan_id} className="hover:bg-slate-900/40 font-bold">
                    <td className="p-3 text-slate-500">{row.plan_id}</td>
                    <td className="p-3 text-blue-400">{row.user_id}</td>
                    <td className="p-3 font-sans text-white">{row.title}</td>
                    <td className="p-3 font-sans text-slate-500 text-[10px]">{row.description}</td>
                    <td className="p-3">
                      <span className={`px-1.5 py-0.5 rounded text-[9.5px] ${row.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* NOTIFICATIONS TABLE */}
          {selectedTable === 'notifications' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">id</th>
                  <th className="p-3">user_id</th>
                  <th className="p-3">title</th>
                  <th className="p-3">is_read</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.notifications.map((row: any) => (
                  <tr key={row.notification_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-slate-500">{row.notification_id}</td>
                    <td className="p-3 text-blue-400">{row.user_id}</td>
                    <td className="p-3 font-sans text-white font-medium">{row.title}</td>
                    <td className="p-3">
                      <span className={row.is_read ? 'text-slate-600' : 'text-emerald-400 font-black'}>
                        {row.is_read ? 'READ' : 'UNREAD 📬'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* USER ACTIVITIES */}
          {selectedTable === 'userActivities' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">activity_id</th>
                  <th className="p-3">user_id</th>
                  <th className="p-3">login_time</th>
                  <th className="p-3">logout_time</th>
                  <th className="p-3">device</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.userActivities.map((row: any) => (
                  <tr key={row.activity_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-slate-500">{row.activity_id}</td>
                    <td className="p-3 text-blue-400">{row.user_id}</td>
                    <td className="p-3 text-slate-400 text-[10.5px] font-mono">{new Date(row.login_time).toLocaleString()}</td>
                    <td className="p-3 text-slate-400 text-[10.5px] font-mono">
                      {row.logout_time ? new Date(row.logout_time).toLocaleString() : <Sparkles className="w-3 h-3 text-emerald-500 animate-spin inline" />}
                    </td>
                    <td className="p-3 text-white font-sans font-medium">{row.device_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* ADMIN AUDIT LOGS */}
          {selectedTable === 'adminLogs' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                  <th className="p-3">log_id</th>
                  <th className="p-3">admin_id</th>
                  <th className="p-3">action</th>
                  <th className="p-3">target_user_id</th>
                  <th className="p-3">created_at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                {dbState.adminLogs.map((row: any) => (
                  <tr key={row.log_id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-red-400 font-mono">{row.log_id}</td>
                    <td className="p-3 text-slate-400 font-mono">{row.admin_id}</td>
                    <td className="p-3 text-amber-500 font-black uppercase text-[10px]">{row.action}</td>
                    <td className="p-3 text-blue-300 font-mono">{row.target_user_id}</td>
                    <td className="p-3 text-[10px] text-slate-500 font-mono">{new Date(row.created_at).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>

      {/* SQL schema layout reference card */}
      <div className="bg-emerald-500/5 border border-emerald-500/25 rounded-2xl p-4 flex gap-3.5">
        <div className="w-9 h-9 rounded-full bg-emerald-600/10 text-emerald-400 flex items-center justify-center flex-shrink-0 text-xl font-bold font-mono">
          🗃️
        </div>
        <div>
          <span className="text-xs text-white font-black uppercase block mb-1">Relational Database Context:</span>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Select table and interact with the physical device emulator on left side. Any state modification (login, gaming highscore submit, planner insertion) triggers live SQL Statements running behind the scenes.
          </p>
        </div>
      </div>

    </div>
  );
};
