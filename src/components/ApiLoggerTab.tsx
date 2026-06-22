import React from 'react';
import { Terminal } from 'lucide-react';

interface ApiLoggerTabProps {
  dbState: any;
  selectedRequestLog: any;
  setSelectedRequestLog: (log: any) => void;
}

export const ApiLoggerTab: React.FC<ApiLoggerTabProps> = ({
  dbState,
  selectedRequestLog,
  setSelectedRequestLog
}) => {
  return (
    <div id="content-api" className="space-y-6">
      
      <div>
        <h3 className="text-xl font-extrabold text-white font-sans">Dynamic REST APIs Debugger & Tracer</h3>
        <p className="text-xs text-slate-300 mt-1 font-sans">
          Trace live HTTP requests exchanged between the Expo Go device and custom backend endpoints. Expand any entry to dissect Bearer Tokens, decoded payloads, and route controllers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        
        {/* Left network lines logger log trace span 5 */}
        <div className="md:col-span-5 bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2 max-h-[460px] overflow-y-auto">
          <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block mb-2 px-1 text-center border-b border-slate-800 pb-2 font-mono">REST API Lines Logs</span>
          {(!dbState.networkLogs || dbState.networkLogs.length === 0) ? (
            <div className="text-center font-bold text-slate-500 py-10 text-xs font-sans">No active request logs recorded. Move the phone above!</div>
          ) : (
            dbState.networkLogs.map((log: any) => {
              const isSelect = selectedRequestLog?.id === log.id;
              const isPost = log.method === 'POST';
              const isGet = log.method === 'GET';
              return (
                <button
                  key={log.id}
                  className={`w-full text-left font-mono text-[11px] p-2 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${isSelect ? 'bg-blue-600/15 border-blue-500 text-blue-400 shadow' : 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-300'}`}
                  onClick={() => setSelectedRequestLog(log)}
                >
                  <div className="flex items-center gap-2">
                    <span className={`px-1 rounded text-[9px] font-black ${isPost ? 'bg-emerald-600 text-white' : isGet ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white'}`}>
                      {log.method}
                    </span>
                    <span className="truncate max-w-[120px]">{log.url}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{log.status}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Right inspector detail panel span 7 */}
        <div className="md:col-span-7 flex flex-col gap-3">
          
          {selectedRequestLog ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 max-h-[465px] overflow-y-auto font-mono text-xs text-slate-300 select-text">
              <div className="flex justify-between items-center border-b border-slate-885 pb-2 flex-wrap gap-2">
                <span className="text-xs uppercase text-slate-400 font-extrabold tracking-wider font-sans">Dissecting Web Request</span>
                <span className="text-[10px] bg-slate-950 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full">{selectedRequestLog.timestamp}</span>
              </div>

              {/* Request parameters */}
              <div className="space-y-1 bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                <span className="text-[10px] uppercase font-black text-slate-500">HTTP Route Protocol</span>
                <p className="text-white font-extrabold text-[12px]">{selectedRequestLog.method} https://firm-labs-api.com{selectedRequestLog.url}</p>
                <p className="text-[10px] text-emerald-400">Status Clearance: {selectedRequestLog.status} OK</p>
              </div>

              {/* JWT Header */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-black text-slate-500 block">Bearer Token Headers</span>
                <div className="bg-slate-950 p-2 text-[10px] rounded border border-slate-850 text-slate-450 uppercase truncate">
                  {selectedRequestLog.requestHeaders?.['Authorization'] || 'Authorization: None'}
                </div>
              </div>

              {/* JWT decoded token payloads satisfying security requirements */}
              {selectedRequestLog.decodedToken && (
                <div className="space-y-1 bg-slate-950/40 p-2 w-full rounded border border-blue-500/20 text-slate-300">
                  <span className="text-[9.5px] uppercase font-black text-blue-400 block tracking-wider font-sans">Decoded JWT Payload (RBAC Verification)</span>
                  <pre className="text-[10.5px]">{JSON.stringify(selectedRequestLog.decodedToken, null, 2)}</pre>
                </div>
              )}

              {/* SQL logs representation */}
              {selectedRequestLog.sqlQueries?.length > 0 && (
                <div className="space-y-1">
                  <span className="text-[9.5px] uppercase font-black text-slate-500 block">SQL Relational pipeline execution</span>
                  <div className="bg-slate-950 p-2 rounded text-[10px] text-amber-500">
                    {selectedRequestLog.sqlQueries.map((q: string, i: number) => <p key={i}>{q}</p>)}
                  </div>
                </div>
              )}

              {/* Backend controller source code block */}
              <div>
                <span className="text-[10px] uppercase font-black text-slate-500 block mb-1">Route Controller Logic (Server source)</span>
                <div className="bg-slate-950 p-2 rounded border border-slate-850 max-h-[140px] overflow-auto text-[10px]">
                  <pre>{selectedRequestLog.endpointSource}</pre>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-500 font-bold text-xs flex flex-col justify-center items-center gap-2 aspect-[4/3] font-sans">
              <Terminal className="w-10 h-10 text-slate-700 animate-pulse" />
              Select any traced Request on left side to run real-time JWT decryption analysis and database operations checks!
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
