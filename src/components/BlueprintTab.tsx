import React from 'react';
import { Search, FileCode } from 'lucide-react';
import { EXPO_MOCK_CODE, CodeFile } from '../data/mockCode';

interface BlueprintTabProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedFile: CodeFile;
  setSelectedFile: (file: CodeFile) => void;
}

export const BlueprintTab: React.FC<BlueprintTabProps> = ({
  searchQuery,
  setSearchQuery,
  selectedFile,
  setSelectedFile
}) => {
  return (
    <div id="content-blueprint" className="space-y-6">
      <div>
        <h3 className="text-xl font-extrabold text-white">Full-Stack Application Blueprint</h3>
        <p className="text-xs text-slate-400 mt-1">
          Inspect the fully structured Expo Go (SDK 54) layout workspace schemas. Select any template file to inspect styling, AsyncStorage caching structures, and SQL configurations in full.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left inner tree selector span 4 */}
        <div className="md:col-span-5 bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex flex-col gap-2.5 max-h-[440px] overflow-y-auto">
          {/* Search file tree */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search file trees..."
              className="w-full text-xs bg-slate-900 border border-slate-800 pl-8 pr-3 py-1.5 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* File tree categorizations */}
          {(['Pages', 'Components', 'Local Storage', 'Backend API', 'Database Schema'] as const).map(cat => {
            const files = EXPO_MOCK_CODE.filter(f => f.category === cat && f.name.toLowerCase().includes(searchQuery.toLowerCase()));
            if (files.length === 0) return null;
            return (
              <div key={cat} className="space-y-1">
                <span className="text-[9px] uppercase font-extrabold text-slate-500 block px-1 tracking-wider mt-1">{cat}</span>
                {files.map(file => {
                  const isSel = selectedFile.name === file.name;
                  return (
                    <button
                      key={file.name}
                      className={`w-full text-left font-mono text-[11px] font-bold p-1.5 px-2.5 rounded-lg flex items-center gap-2 transition-all ${isSel ? 'bg-blue-600/15 border border-blue-500/30 text-blue-400' : 'text-slate-400 hover:text-white border border-transparent'}`}
                      onClick={() => setSelectedFile(file)}
                    >
                      <FileCode className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Right inner code inspector span 7 */}
        <div className="md:col-span-7 flex flex-col gap-3.5 overflow-hidden">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex-1 flex flex-col max-h-[340px] overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
              <span className="text-xs text-white uppercase font-black tracking-widest">{selectedFile.name} Source</span>
              <button
                className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10.5px] font-bold px-2 py-0.5 rounded border border-slate-700/60"
                onClick={() => {
                  navigator.clipboard.writeText(selectedFile.code);
                  alert('Copied to clipboard!');
                }}
              >
                Copy
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950/50 p-2.5 rounded text-[11px] font-mono leading-relaxed text-slate-300 select-text">
              <pre>{selectedFile.code}</pre>
            </div>
          </div>

          {/* Learn note underneath */}
          <div id="blue-note" className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center flex-shrink-0 text-blue-400 text-lg font-bold">
              ℹ️
            </div>
            <div>
              <span className="text-xs text-white font-black uppercase tracking-wider block mb-1">
                Architectural Concept:
              </span>
              <p className="text-[11.5px] text-slate-400 leading-relaxed">
                {selectedFile.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
