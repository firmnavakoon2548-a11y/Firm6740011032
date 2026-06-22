import React from 'react';
import { Terminal, Download, RefreshCw, Eye, Database, Activity } from 'lucide-react';
import { dbStore } from '../data/dbStore';

interface SqliteTabProps {
  sqliteQuery: string;
  setSqliteQuery: (query: string) => void;
  hoveredSchemaTable: string | null;
  setHoveredSchemaTable: (table: string | null) => void;
  sqliteResult: any;
  handleSqliteExecute: (custom?: string) => void;
  exportSchemaToPNG: () => void;
}

export const SqliteTab: React.FC<SqliteTabProps> = ({
  sqliteQuery,
  setSqliteQuery,
  hoveredSchemaTable,
  setHoveredSchemaTable,
  sqliteResult,
  handleSqliteExecute,
  exportSchemaToPNG
}) => {
  return (
    <div id="content-sqlite" className="space-y-6">
      
      {/* Header overview block */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h3 className="text-xl font-extrabold text-white flex items-center gap-2 font-sans">
            <Terminal className="w-5 h-5 text-blue-400" />
            SQLite Database Console & ER Diagrams
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Visualize the internal relational metadata schema structure and test direct SQL query mutations synchronously against the database.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            id="btn-export-sqlite-schema"
            className="bg-blue-600 hover:bg-blue-500 border border-blue-700/50 text-white text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl cursor-pointer transition-all duration-200 shadow-md hover:shadow-blue-500/10"
            onClick={exportSchemaToPNG}
          >
            <Download className="w-3.5 h-3.5 text-white animate-pulse" />
            Export Schema PNG
          </button>
          <button
            className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl self-start cursor-pointer transition-all duration-200"
            onClick={() => {
              dbStore.resetSeed();
              handleSqliteExecute('SELECT * FROM users LIMIT 3;');
              alert('SQLite memory restored to preloaded seeds and result table refreshed.');
            }}
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-500" />
            Reset SQLite Data
          </button>
        </div>
      </div>

      {/* Section 1: INTERACTIVE ENTITY RELATIONSHIP CARD DIAGRAM */}
      <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs uppercase font-black text-slate-400 tracking-wider font-sans">
              Interactive Schema Entity-Relationship Diagrams
            </h4>
            <p className="text-[10px] text-slate-500 font-sans">
              Hover over a table to highlight relational constraints and click any column/card to automatically load its query templates.
            </p>
          </div>
          {hoveredSchemaTable && (
            <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
              Active relationships: users ➜ {hoveredSchemaTable}
            </span>
          )}
        </div>

        {/* Schema layout split by domains */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Domain Group 1 */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-black text-slate-500 block border-b border-slate-850 pb-1">Core Identity Group</span>
            
            {/* USER TABLE SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('users')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'users' 
                  ? 'border-blue-500 ring-1 ring-blue-500/40 shadow-blue-500/10' 
                  : hoveredSchemaTable ? 'opacity-45 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery('SELECT * FROM users;');
                handleSqliteExecute('SELECT * FROM users;');
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">Users <span className="text-[9px] text-slate-500 font-sans font-normal">(9 cols)</span></span>
                <span className="text-[8px] bg-blue-600/15 text-blue-400 font-extrabold uppercase px-1 rounded">Identity</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400 font-bold">id (id)</span><span>TEXT (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>email</span><span>TEXT</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-slate-500 font-sans">password_hash</span><span>TEXT</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>role</span><span>TEXT</span></div>
                <div className="flex justify-between"><span>login_count</span><span>INTEGER</span></div>
              </div>
            </div>

            {/* PROFILES TABLE SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('profiles')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'profiles' 
                  ? 'border-blue-500 ring-1 ring-blue-500/40 shadow-blue-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT * FROM profiles WHERE nationality = 'Thai';");
                handleSqliteExecute("SELECT * FROM profiles WHERE nationality = 'Thai';");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">Profiles</span>
                <span className="text-[8px] bg-blue-600/15 text-blue-400 font-extrabold uppercase px-1 rounded">Profile</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400 font-bold">user_id</span><span>TEXT (PK/FK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>display_name</span><span>TEXT</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>nationality</span><span>TEXT</span></div>
                <div className="flex justify-between"><span>skills (array)</span><span>TEXT</span></div>
              </div>
            </div>

          </div>

          {/* Domain Group 2 */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-black text-slate-500 block border-b border-slate-850 pb-1">Activity & Interactions</span>
            
            {/* PLANS SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('plans')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'plans' 
                  ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT * FROM plans WHERE status = 'active';");
                handleSqliteExecute("SELECT * FROM plans WHERE status = 'active';");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">Plans</span>
                <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Planner</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">plan_id</span><span>INTEGER (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>title</span><span>TEXT</span></div>
                <div className="flex justify-between"><span>status</span><span>TEXT</span></div>
              </div>
            </div>

            {/* CHATS SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('chats')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'chats' 
                  ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT message_id, message, created_at FROM chats;");
                handleSqliteExecute("SELECT message_id, message, created_at FROM chats;");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">Chats</span>
                <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Messages</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">message_id</span><span>TEXT (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">sender_id</span><span>TEXT (FK)</span></div>
                <div className="flex justify-between"><span>message</span><span>TEXT</span></div>
              </div>
            </div>

            {/* USER ACTIVITIES SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('userActivities')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'userActivities' 
                  ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT * FROM userActivities ORDER BY activity_id DESC;");
                handleSqliteExecute("SELECT * FROM userActivities ORDER BY activity_id DESC;");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">UserActivities</span>
                <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Audits</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">activity_id</span><span>INTEGER (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK)</span></div>
                <div className="flex justify-between"><span>device_name</span><span>TEXT</span></div>
              </div>
            </div>

          </div>

          {/* Domain Group 3 */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-black text-slate-550 block border-b border-slate-850 pb-1">Leaderboards & Controls</span>
            
            {/* GAMES SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('games')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'games' 
                  ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                  : hoveredSchemaTable === 'gameScores' ? 'border-rose-500/50 border-dashed animate-pulse ring-1 ring-rose-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT * FROM games;");
                handleSqliteExecute("SELECT * FROM games;");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">Games</span>
                <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Console</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">game_id</span><span>TEXT (PK)</span></div>
                <div className="flex justify-between text-slate-400"><span>game_name</span><span>TEXT</span></div>
              </div>
            </div>

            {/* GAMESCORES SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('gameScores')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'gameScores' 
                  ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT score_id, score, level FROM gameScores ORDER BY score DESC;");
                handleSqliteExecute("SELECT score_id, score, level FROM gameScores ORDER BY score DESC;");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">GameScores</span>
                <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Scores</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">score_id</span><span>INTEGER (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK ➜ Users.id)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400">game_id</span><span>TEXT (FK ➜ Games)</span></div>
                <div className="flex justify-between"><span>score</span><span>INTEGER</span></div>
              </div>
            </div>

            {/* ADMIN LOGS SCHEMA CARD */}
            <div
              onMouseEnter={() => setHoveredSchemaTable('adminLogs')}
              onMouseLeave={() => setHoveredSchemaTable(null)}
              className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                hoveredSchemaTable === 'adminLogs' 
                  ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                  : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
              }`}
              onClick={() => {
                setSqliteQuery("SELECT * FROM adminLogs LIMIT 2;");
                handleSqliteExecute("SELECT * FROM adminLogs LIMIT 2;");
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-black text-white font-mono flex items-center gap-1">AdminLogs</span>
                <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Privileges</span>
              </div>
              <div className="text-[10px] font-mono space-y-1 text-slate-400">
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">log_id</span><span>INTEGER (PK)</span></div>
                <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">admin_id</span><span>TEXT (FK)</span></div>
                <div className="flex justify-between"><span>action</span><span>TEXT</span></div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Section 2: SQLite QUERY RUNNER CONSOLE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Left Console Input - span 5 */}
        <div className="lg:col-span-5 bg-slate-900/40 p-4 border border-slate-800 rounded-2xl space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 font-sans">SQL Statement Input</span>
            <span className="text-[9.5px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded font-mono border border-emerald-500/10">SQLite Engine</span>
          </div>

          <div className="space-y-1">
            <textarea
              className="w-full h-32 p-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl font-mono text-xs text-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500 select-text"
              value={sqliteQuery}
              onChange={(e) => setSqliteQuery(e.target.value)}
              placeholder="Enter SQLite SELECT, UPDATE, INSERT or DELETE command;"
            />
          </div>

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 transition font-bold py-2.5 rounded-xl text-xs text-white shadow-md flex items-center justify-center gap-2 cursor-pointer"
            onClick={() => handleSqliteExecute()}
          >
            <Terminal className="w-3.5 h-3.5" />
            Run SQL Statement
          </button>

          {/* Preloaded Template Snippets */}
          <div className="space-y-2 pt-2 border-t border-slate-900">
            <span className="text-[9.5px] uppercase font-black text-slate-500 block font-sans">Template Query runner presets:</span>
            <div className="flex flex-col gap-1.5 font-mono text-[10px]">
              
              <button
                className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                onClick={() => {
                  const q = 'SELECT * FROM users;';
                  setSqliteQuery(q);
                  handleSqliteExecute(q);
                }}
              >
                ⚡ SELECT * FROM users;
              </button>

              <button
                className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                onClick={() => {
                  const q = "SELECT display_name, nationality, skills FROM profiles WHERE nationality = 'Thai';";
                  setSqliteQuery(q);
                  handleSqliteExecute(q);
                }}
              >
                ⚡ SELECT profiles WHERE nationality='Thai';
              </button>

              <button
                className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                onClick={() => {
                  const q = 'SELECT score, level FROM gameScores ORDER BY score DESC LIMIT 3;';
                  setSqliteQuery(q);
                  handleSqliteExecute(q);
                }}
              >
                ⚡ SELECT gameScores LIMIT 3 ORDER score DESC;
              </button>

              <button
                className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                onClick={() => {
                  const q = 'SELECT chats.message_id, chats.message, profiles.display_name FROM chats JOIN profiles ON chats.sender_id = profiles.user_id;';
                  setSqliteQuery(q);
                  handleSqliteExecute(q);
                }}
              >
                ⚡ JOIN (Chats + Profiles Relations);
              </button>

              <button
                className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                onClick={() => {
                  const q = "UPDATE users SET role = 'admin' WHERE id = 'user-firm-001';";
                  setSqliteQuery(q);
                  handleSqliteExecute(q);
                }}
              >
                ⚡ UPDATE users SET role='admin';
              </button>

            </div>
          </div>

        </div>

        {/* Right Compilation Console Output grid - span 7 */}
        <div className="lg:col-span-7 flex flex-col items-stretch">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl flex-1 flex flex-col p-4 min-h-[350px]">
            
            <div className="flex justify-between items-center pb-2.5 mb-3 border-b border-slate-900 text-xs text-slate-400">
              <span className="font-bold flex items-center gap-1.5 font-sans">
                <Eye className="w-3.5 h-3.5 text-blue-400" />
                Query Execution Output Box
              </span>
              {sqliteResult && !sqliteResult.error && (
                <span className="font-mono text-[9px] bg-emerald-600/10 text-emerald-400 border border-emerald-500/10 rounded px-2">
                  ROWS RETURNED: {sqliteResult.rows?.length || 0}
                </span>
              )}
            </div>

            {/* Display Outputs */}
            {!sqliteResult ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-600 space-y-1 font-mono py-20 text-center">
                <Database className="w-10 h-10 text-slate-700 animate-pulse" />
                <span className="text-[10px] font-bold">AWAITING SQL STATEMENT COMPILE...</span>
              </div>
            ) : sqliteResult.error ? (
              <div className="flex-1 p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-rose-400 text-xs font-mono whitespace-pre-wrap select-text h-full">
                <div className="font-bold text-[10.5px] uppercase flex items-center gap-1.5 mb-1 text-rose-500 font-sans">
                  🚫 SQLite Trace Error:
                </div>
                {sqliteResult.error}
              </div>
            ) : !sqliteResult.rows || sqliteResult.rows.length === 0 ? (
              <div className="flex-1 p-4 flex flex-col items-center justify-center font-mono text-slate-500 border border-slate-900 border-dashed rounded-xl py-16 text-center">
                <Activity className="w-8 h-8 text-rose-800 mb-2 animate-bounce" />
                <span className="text-xs font-bold text-slate-400">Query compiled successfully.</span>
                <span className="text-[10px] mt-0.5">Returned 0 rows because no records matched your selection.</span>
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-900 rounded-xl scrollbar-thin max-h-[320px] select-text">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 font-mono">
                      {sqliteResult.columns?.map((col: string, i: number) => (
                        <th key={i} className="p-2.5 border-r border-slate-850 shrink-0">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 font-mono text-[10.5px] text-slate-350">
                    {sqliteResult.rows.map((row: any, rIdx: number) => (
                      <tr key={rIdx} className="hover:bg-slate-900/30">
                        {sqliteResult.columns?.map((col: string, cIdx: number) => {
                          const cellVal = row[col];
                          let renderedVal = String(cellVal);
                          if (Array.isArray(cellVal)) {
                            renderedVal = `[ ${cellVal.join(', ')} ]`;
                          } else if (typeof cellVal === 'object' && cellVal !== null) {
                            renderedVal = JSON.stringify(cellVal);
                          } else if (cellVal === true) {
                            renderedVal = 'TRUE';
                          } else if (cellVal === false) {
                            renderedVal = 'FALSE';
                          } else if (cellVal === null || cellVal === undefined) {
                            renderedVal = 'NULL';
                          }
                          
                          // Highlight formatting for PK and ids
                          const isIdCol = col.toLowerCase().includes('id') || col.toLowerCase().includes('email');
                          return (
                            <td key={cIdx} className={`p-2.5 border-r border-slate-900 ${isIdCol ? 'text-blue-400 font-bold' : ''}`}>
                              {renderedVal}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
