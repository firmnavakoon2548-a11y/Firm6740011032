import React from 'react';
import { Sparkles, HelpCircle } from 'lucide-react';
import { CodeFile } from '../data/mockCode';

interface GeminiExpertTabProps {
  selectedFile: CodeFile;
  geminiPrompt: string;
  setGeminiPrompt: (val: string) => void;
  geminiLoading: boolean;
  geminiError: string | null;
  geminiResponse: string | null;
  handleGeminiSubmit: (e: React.FormEvent) => void;
}

export const GeminiExpertTab: React.FC<GeminiExpertTabProps> = ({
  selectedFile,
  geminiPrompt,
  setGeminiPrompt,
  geminiLoading,
  geminiError,
  geminiResponse,
  handleGeminiSubmit
}) => {
  return (
    <div id="content-gemini" className="space-y-6">
      
      <div>
        <h3 className="text-xl font-extrabold text-white flex items-center gap-2 font-sans">
          <Sparkles className="w-5 h-5 text-blue-400" />
          Ask Gemini SDK Architectural Expert
        </h3>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          Direct server-side inquiry powered safely by the Google Gemini API key. Ask how to set up native navigation, handle secure keys, or bridge stylesheets to device runtimes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        
        {/* Query panel span 5 */}
        <form onSubmit={handleGeminiSubmit} className="md:col-span-5 bg-slate-900/40 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4 font-sans">
          <div className="space-y-3 flex-1">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">Formulate inquiry</span>
            
            <div className="bg-slate-950 p-3 rounded-xl text-xs space-y-2 border border-slate-850">
              <span className="text-[9.5px] uppercase font-black text-slate-550 block font-mono">Context telemetry file:</span>
              <p className="text-white font-mono">{selectedFile.name}</p>
              <p className="text-[10px] text-slate-550 leading-relaxed font-sans truncate">{selectedFile.description}</p>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Your prompt</label>
              <textarea
                className="w-full text-xs bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white font-sans focus:outline-none focus:ring-1 focus:ring-blue-500 h-28"
                value={geminiPrompt}
                onChange={e => setGeminiPrompt(e.target.value)}
                placeholder="Type inquiry here..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 font-bold py-2.5 rounded-xl text-xs text-white tracking-wide shadow flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            disabled={geminiLoading}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {geminiLoading ? 'Consulting Gemini...' : 'Query Gemini SDK Advisor'}
          </button>
        </form>

        {/* Reply container panel span 7 */}
        <div className="md:col-span-7 flex flex-col justify-stretch">
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-sm leading-relaxed font-sans text-slate-300 select-text flex-1 flex flex-col max-h-[350px] overflow-y-auto">
            <span className="text-[9.5px] uppercase font-black text-slate-500 tracking-widest block mb-3 border-b border-slate-900 pb-2">Gemini Consultation feedback</span>
            
            {geminiLoading ? (
              <div className="flex-1 flex flex-col justify-center items-center gap-2 font-mono">
                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-slate-500 font-bold tracking-wider">Querying deep networks on port 3000...</p>
              </div>
            ) : geminiError ? (
              <div className="bg-rose-955 bg-rose-950/20 text-rose-455 text-rose-400 p-4 border border-rose-500/20 rounded-xl text-xs">
                {geminiError}
              </div>
            ) : geminiResponse ? (
              <div className="whitespace-pre-line text-xs font-medium text-slate-200">
                {geminiResponse}
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center gap-1 text-slate-600 font-bold text-xs">
                <HelpCircle className="w-8 h-8 text-slate-700 animate-pulse" />
                Consult with Gemini to understand how to move code to active physical devices.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
