import React from 'react';
import { EXPO_MOCK_CODE } from '../data/mockCode';

interface LabTabProps {
  labSelectedComponent: string;
  setLabSelectedComponent: (val: string) => void;
  labHeading: string;
  setLabHeading: (val: string) => void;
  labSubtext: string;
  setLabSubtext: (val: string) => void;
  labScore: number;
  setLabScore: (val: number) => void;
  labLevel: number;
  setLabLevel: (val: number) => void;
  labStatus: 'active' | 'completed';
  setLabStatus: (val: 'active' | 'completed') => void;
}

export const LabTab: React.FC<LabTabProps> = ({
  labSelectedComponent,
  setLabSelectedComponent,
  labHeading,
  setLabHeading,
  labSubtext,
  setLabSubtext,
  labScore,
  setLabScore,
  labLevel,
  setLabLevel,
  labStatus,
  setLabStatus
}) => {
  return (
    <div id="content-lab" className="space-y-6">
      
      <div>
        <h3 className="text-xl font-extrabold text-white">"Firm" Component Studio Playground</h3>
        <p className="text-xs text-slate-300 mt-1">
          Examine the individual customized UI elements (Firm001 - Firm007). In Expo Go SDK 54, custom visual elements represent standardized layout units mapping and syncing user inputs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        
        {/* Selector & Props editor span 5 */}
        <div className="md:col-span-5 bg-slate-900/40 border border-slate-800 rounded-2xl p-4 space-y-4">
          
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1.5">Select Components</label>
            <select
              value={labSelectedComponent}
              onChange={e => setLabSelectedComponent(e.target.value)}
              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 rounded-lg text-white"
            >
              <option value="Firm001">Firm001 (Splash Loader Block)</option>
              <option value="Firm002">Firm002 (Auth Layout Card)</option>
              <option value="Firm003">Firm003 (Hub Grid Navigate Cards)</option>
              <option value="Firm004">Firm004 (Reaction Gaming HUD)</option>
              <option value="Firm005">Firm005 (Chat message bubble alignments)</option>
              <option value="Firm006">Firm006 (Schedule Milestone Cell)</option>
              <option value="Firm007">Firm007 (Avatar Profile display block)</option>
            </select>
          </div>

          <div className="border-t border-slate-800/60 pt-3.5 space-y-3.5">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Modify Component Props</span>
            
            {/* Interactive form props builder depending on choices */}
            {labSelectedComponent === 'Firm001' && (
              <>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Splash Heading</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labHeading}
                    onChange={e => setLabHeading(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Subtext Info</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labSubtext}
                    onChange={e => setLabSubtext(e.target.value)}
                  />
                </div>
              </>
            )}

            {labSelectedComponent === 'Firm003' && (
              <>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Target Card Title</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labHeading}
                    onChange={e => setLabHeading(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Subtext description</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labSubtext}
                    onChange={e => setLabSubtext(e.target.value)}
                  />
                </div>
              </>
            )}

            {labSelectedComponent === 'Firm004' && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Accumulated score</label>
                  <input
                    type="number"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labScore}
                    onChange={e => setLabScore(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Stage level</label>
                  <input
                    type="number"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labLevel}
                    onChange={e => setLabLevel(Number(e.target.value))}
                  />
                </div>
              </div>
            )}

            {labSelectedComponent === 'Firm005' && (
              <div>
                <label className="text-[10.5px] text-slate-400 block mb-1">Simulated chat text</label>
                <textarea
                  className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16"
                  value={labHeading}
                  onChange={e => setLabHeading(e.target.value)}
                />
              </div>
            )}

            {labSelectedComponent === 'Firm006' && (
              <>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Plan Title</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labHeading}
                    onChange={e => setLabHeading(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Description</label>
                  <input
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labSubtext}
                    onChange={e => setLabSubtext(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Execution Status</label>
                  <select
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                    value={labStatus}
                    onChange={e => setLabStatus(e.target.value as any)}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </>
            )}

            {labSelectedComponent === 'Firm007' && (
              <>
                <div>
                  <label className="text-[10.5px] text-slate-400 block mb-1">Student bio statement</label>
                  <textarea
                    className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16"
                    value={labSubtext}
                    onChange={e => setLabSubtext(e.target.value)}
                  />
                </div>
              </>
            )}

          </div>

        </div>

        {/* Render playground visualization span 7 */}
        <div className="md:col-span-7 flex flex-col gap-4">
          
          {/* Visual box panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center items-center min-h-[180px] relative">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black absolute top-3 left-4">Isolated Visual Render: {labSelectedComponent}</span>
            
            {/* Render custom Web duplicates of Native components according to selection */}
            <div className="w-full max-w-[340px]">
              {labSelectedComponent === 'Firm001' && (
                <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl text-center relative">
                  <span className="text-[8.5px] text-blue-400 font-extrabold uppercase font-mono tracking-wider block mb-1 justify-center">Firm001 Splash header</span>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mx-auto mb-2 animate-ping" />
                  <h4 className="text-base font-black text-white">{labHeading}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">{labSubtext}</p>
                </div>
              )}

              {labSelectedComponent === 'Firm002' && (
                <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-3">
                  <span className="text-[8.5px] text-emerald-400 font-extrabold uppercase block mb-1 tracking-wider font-mono">Firm002 Auth Form Card</span>
                  <div className="space-y-1.5 text-left text-xs text-slate-400 block">
                    <span>Account Email Address:</span>
                    <div className="bg-slate-900 border border-slate-800 p-2 rounded text-slate-200">firm@gmail.com</div>
                  </div>
                  <div className="space-y-1.5 text-left text-xs text-slate-400 block">
                    <span>Hashed Secret Lock:</span>
                    <div className="bg-slate-900 border border-slate-800 p-2 rounded text-slate-400">•••••••••••••••</div>
                  </div>
                  <button className="w-full bg-blue-600 text-white font-bold py-2 rounded text-xs cursor-pointer">CREATE REGISTER</button>
                </div>
              )}

              {labSelectedComponent === 'Firm003' && (
                <div className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 rounded-xl flex justify-between items-center transition-all cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🎮</span>
                    <div>
                      <h4 className="text-xs font-black text-white">{labHeading}</h4>
                      <p className="text-[10px] text-slate-500">{labSubtext}</p>
                    </div>
                  </div>
                  <span className="text-[9px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono px-1.5 py-0.5 rounded font-extrabold">SDK 54</span>
                </div>
              )}

              {labSelectedComponent === 'Firm004' && (
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">REACTION STAGE</span>
                      <span className="text-base font-extrabold text-blue-400 font-mono">LVL {labLevel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">DEPOSITED SCORE</span>
                      <span className="text-base font-extrabold text-emerald-400 font-mono">{labScore} PTS</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[65%]" />
                  </div>
                  <button className="w-full bg-emerald-600 font-bold py-2 rounded text-xs text-white cursor-pointer">🔒 AUDIT SYNCED REGISTER</button>
                </div>
              )}

              {labSelectedComponent === 'Firm005' && (
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-2">
                  <div className="flex flex-col items-start max-w-[85%]">
                    <span className="text-[8.5px] uppercase font-bold text-slate-500 mb-0.5">Architect-Bot</span>
                    <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-tl-none text-[11.5px] text-slate-200 leading-relaxed font-mono">
                      {labHeading}
                    </div>
                  </div>
                </div>
              )}

              {labSelectedComponent === 'Firm006' && (
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex justify-between items-center transition-all">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${labStatus === 'completed' ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-600'}`}>
                      {labStatus === 'completed' && <span className="text-[9px]">✓</span>}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold leading-tight ${labStatus === 'completed' ? 'line-through text-slate-500' : 'text-white'}`}>{labHeading}</h4>
                      <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{labSubtext}</p>
                    </div>
                  </div>
                  <span>✕</span>
                </div>
              )}

              {labSelectedComponent === 'Firm007' && (
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl text-center space-y-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center font-bold text-lg text-white mx-auto">F</div>
                  <div>
                    <h4 className="text-xs font-black text-white">Firm Navakoon</h4>
                    <p className="text-[10px] text-slate-500 mt-1">firmnavakoon2548@gmail.com</p>
                  </div>
                  <div className="text-left text-xs bg-slate-900 border border-slate-850 p-3 rounded-lg leading-relaxed text-slate-400 select-all">
                    {labSubtext}
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Code Reference of Component */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3 text-xs uppercase font-extrabold text-slate-500">
              <span>👩‍💻 TypeScript Native Component {labSelectedComponent}.tsx</span>
              <button
                className="bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded border border-slate-700/60 font-mono scale-95 cursor-pointer"
                onClick={() => {
                  const file = EXPO_MOCK_CODE.find(f => f.name === `components/${labSelectedComponent}.tsx`);
                  if (file) navigator.clipboard.writeText(file.code);
                  alert('Copied to clipboard!');
                }}
              >
                Copy
              </button>
            </div>
            <div className="max-h-[160px] overflow-auto bg-slate-950/20 text-[10px] font-mono leading-relaxed text-slate-400 select-all scrollbar-thin">
              <pre>
                {EXPO_MOCK_CODE.find(f => f.name === `components/${labSelectedComponent}.tsx`)?.code || 'Unavailable.'}
              </pre>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
