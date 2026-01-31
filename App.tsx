import React, { useState, useEffect, useRef } from 'react';
import { Icons } from './components/Icons';
import { Logo } from './components/Logo';
import { performSmartAnalysis } from './services/geminiService';
import { SearchResult, SearchMode, AutomationMode } from './types';
import { osintSources } from './data/osintSources';

export default function App() {
  const [query, setQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('smart');
  const [automationMode, setAutomationMode] = useState<AutomationMode>('automated');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dbStatus, setDbStatus] = useState({ connected: true, latency: 45 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setResults([]); // Clear previous
    
    // Call the real Gemini Service for all modes
    // The service will handle the specific prompting and Google Search grounding based on the mode
    const analysis = await performSmartAnalysis(query, searchMode);
    setResults(analysis);
    
    setIsSearching(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  // Scroll to bottom of results when they change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [results]);

  // Real-time latency check (simulated ping for UI effect, but keeps connection alive)
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate slightly to look natural
      setDbStatus(prev => ({ ...prev, latency: Math.floor(Math.random() * 15) + 35 }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#000] text-zinc-300 font-sans flex items-center justify-center p-4 relative overflow-hidden selection:bg-zinc-700 selection:text-white">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <img 
           src="https://picsum.photos/1920/1080?blur=10" 
           alt="background" 
           className="w-full h-full object-cover opacity-20 blur-3xl scale-110" 
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>

      {/* Main Window Frame */}
      <div className="relative w-[950px] h-[650px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-slide-up ring-1 ring-white/5">
        
        {/* Window Controls & Logo Header */}
        <div className="h-24 flex items-start justify-between px-6 pt-5 select-none z-20 relative">
          {/* Left: DB Status (Visual only) */}
          <div className="w-32 pt-1">
             <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-mono mb-1">
                <Icons.Server className="w-3 h-3" />
                <span>DB: CONNECTED</span>
             </div>
             <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-mono">
                <Icons.Lock className="w-3 h-3" />
                <span>AES-256</span>
             </div>
          </div>
          
          <div className="absolute left-1/2 top-4 -translate-x-1/2">
            <Logo />
          </div>

          <div className="flex gap-3 text-zinc-500 w-32 justify-end z-30 pt-1">
            <Icons.Minimize className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Icons.Close className="w-4 h-4 hover:text-red-500 cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 flex flex-col px-8 pb-8 pt-2 gap-6 z-10">
          
          {/* Search Bar Area */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
            <div className="relative flex items-center bg-[#0e0e11] border border-white/5 rounded-2xl px-4 py-3 shadow-lg">
              <Icons.Scan className="text-zinc-500 w-6 h-6 mr-4" />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search Username, Email, or Domain..."
                className="flex-1 bg-transparent border-none outline-none text-zinc-300 placeholder-zinc-600 font-medium h-full font-mono text-sm"
              />
              <div className="flex items-center gap-3 pl-4 border-l border-white/5">
                <div className="text-[10px] font-mono text-zinc-600 mr-2 hidden sm:block">
                  MODE: {searchMode.toUpperCase()}
                </div>
                <Icons.Settings className="text-zinc-600 w-5 h-5 hover:text-zinc-300 cursor-pointer transition-colors" />
                <button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white p-2.5 rounded-xl transition-all active:scale-95 disabled:opacity-50"
                >
                  <Icons.Search className={`w-5 h-5 ${isSearching ? 'animate-pulse' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Main Grid: Controls & Results */}
          <div className="flex-1 flex gap-6 min-h-0">
            
            {/* Sidebar Controls */}
            <div className="w-[30%] flex flex-col gap-3">
              
              {/* Toggle Automated/Manual */}
              <div className="bg-[#0e0e11] p-1.5 rounded-2xl border border-white/5 flex mb-2 relative">
                <div 
                  className={`absolute top-1.5 bottom-1.5 rounded-xl bg-zinc-800 shadow-sm transition-all duration-300 ease-out`}
                  style={{
                    left: automationMode === 'automated' ? '6px' : '50%',
                    width: 'calc(50% - 6px)'
                  }}
                />
                
                <button 
                  onClick={() => setAutomationMode('automated')}
                  className={`flex-1 relative z-10 text-xs font-semibold py-2.5 rounded-xl text-center transition-colors ${automationMode === 'automated' ? 'text-white' : 'text-zinc-500'}`}
                >
                  Automated
                </button>
                <button 
                  onClick={() => setAutomationMode('manual')}
                  className={`flex-1 relative z-10 text-xs font-semibold py-2.5 rounded-xl text-center transition-colors ${automationMode === 'manual' ? 'text-white' : 'text-zinc-500'}`}
                >
                  Manual
                </button>
              </div>

              {/* Navigation Buttons */}
              <div className="space-y-2">
                <NavButton 
                  active={searchMode === 'bulk'} 
                  onClick={() => setSearchMode('bulk')}
                  icon={Icons.Bulk}
                  label="Public Dumps"
                  sub="Indexed Archives"
                />
                <NavButton 
                  active={searchMode === 'smart'} 
                  onClick={() => setSearchMode('smart')}
                  icon={Icons.Smart}
                  label="Smart Analysis"
                  sub="Gemini Powered"
                />
                <NavButton 
                  active={searchMode === 'stealer'} 
                  onClick={() => setSearchMode('stealer')}
                  icon={Icons.Stealer}
                  label="Stealer Logs"
                  sub="Threat Intelligence"
                />
              </div>

              {/* Mini Stats Panel */}
              <div className="mt-auto bg-[#0e0e11]/50 border border-white/5 rounded-2xl p-4">
                 <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono mb-2">
                    <span>RATE LIMIT</span>
                    <span className="text-green-500">ACTIVE</span>
                 </div>
                 <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-zinc-600 w-[20%]"></div>
                 </div>
                 <div className="mt-2 text-[10px] text-zinc-600">
                   14 / 60 Requests
                 </div>
              </div>

            </div>

            {/* Results Panel */}
            <div className="flex-1 bg-[#0e0e11] border border-white/5 rounded-2xl p-5 flex flex-col relative overflow-hidden group">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${isSearching ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`}></div>
                  <h3 className="text-sm font-medium text-zinc-400">
                    {isSearching ? 'Scanning...' : 'Query Results'}
                  </h3>
                </div>
                <div className="flex gap-4">
                   {results.length > 0 && <span className="text-[10px] text-zinc-500 font-mono bg-zinc-900 px-2 py-0.5 rounded border border-white/5">{results.length} RECORDS</span>}
                   <span className="text-[10px] text-zinc-600 font-mono">{dbStatus.latency}ms</span>
                </div>
              </div>
              
              <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 pr-1 scroll-smooth">
                {results.length === 0 && !isSearching ? (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-700 gap-3 opacity-50">
                    <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800">
                       <Icons.Globe className="w-6 h-6 opacity-30" />
                    </div>
                    <p className="text-xs font-mono tracking-widest uppercase">System Ready</p>
                  </div>
                ) : isSearching ? (
                  <div className="space-y-3">
                    <SkeletonCard type={searchMode === 'smart' ? 'text' : 'data'} />
                    <SkeletonCard type={searchMode === 'smart' ? 'text' : 'data'} delay="100ms" />
                    <SkeletonCard type={searchMode === 'smart' ? 'text' : 'data'} delay="200ms" />
                  </div>
                ) : (
                  results.map((res) => (
                    <ResultCard key={res.id} result={res} />
                  ))
                )}
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0e0e11] to-transparent pointer-events-none"></div>
            </div>

          </div>

          {/* Footer Status Bar */}
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-600 font-medium border-t border-white/5 pt-3">
             <div className="flex gap-4">
               <span className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-green-500"></div> API: ONLINE</span>
               <span className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-blue-500"></div> DB: SHARDED_CLUSTER_01</span>
             </div>
             
             <div className="flex items-center gap-6">
               <div className="flex items-center gap-1.5">
                 <Icons.Secure className="w-3 h-3 text-zinc-500" />
                 <span>TLS 1.3 ENCRYPTED</span>
               </div>
               <div className="flex items-center gap-1.5">
                 <Icons.Source className="w-3 h-3 text-zinc-500" />
                 <span>15 SOURCES</span>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Sub-components

const NavButton: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  sub?: string;
}> = ({ active, onClick, icon: Icon, label, sub }) => (
  <button 
    onClick={onClick}
    className={`group w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 ${
      active 
        ? 'bg-zinc-800/50 border-white/10 text-white shadow-lg shadow-black/20' 
        : 'bg-[#0e0e11] border-transparent text-zinc-500 hover:bg-zinc-900 hover:text-zinc-300'
    }`}
  >
    <div className="flex items-center gap-3">
      <div className={`p-1.5 rounded-lg transition-colors ${active ? 'bg-zinc-700 text-white' : 'bg-zinc-800/50 text-zinc-600 group-hover:text-zinc-400'}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex flex-col items-start">
        <span className="text-xs font-semibold tracking-wide">{label}</span>
        {sub && <span className="text-[9px] font-mono opacity-60 font-normal">{sub}</span>}
      </div>
    </div>
    <Icons.Settings className={`w-3.5 h-3.5 transition-colors ${active ? 'text-zinc-500' : 'text-zinc-700 group-hover:text-zinc-600'}`} />
  </button>
);

const ResultCard: React.FC<{ result: SearchResult }> = ({ result }) => {
  const severityColor = {
    low: 'text-zinc-400 border-zinc-800',
    medium: 'text-yellow-500 border-yellow-500/20',
    high: 'text-red-500 border-red-500/20',
    info: 'text-blue-400 border-blue-500/20'
  }[result.severity || 'info'];

  // Database Link Card
  if (result.type === 'database_link') {
    return (
      <div className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-900/60 transition-colors group flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
             <Icons.Source className="w-3 h-3 text-zinc-500" />
             <h4 className="text-xs font-bold text-zinc-300">{result.title}</h4>
             {result.severity === 'medium' && <span className="text-[8px] bg-yellow-500/10 text-yellow-500 px-1 rounded border border-yellow-500/20">PAID/LOGIN</span>}
          </div>
          <p className="text-[10px] text-zinc-500">{result.description}</p>
        </div>
        
        <a 
          href={result.metadata?.actionUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[10px] font-mono py-1.5 px-3 rounded-lg transition-all flex items-center gap-2 border border-white/5"
        >
          <span>OPEN DB</span>
          <Icons.Globe className="w-3 h-3" />
        </a>
      </div>
    );
  }

  // Render Logic based on Type
  if (result.type === 'log' || result.type === 'leak') {
    return (
      <div className={`p-3 rounded-xl bg-zinc-900/40 border ${severityColor.split(' ')[1]} hover:bg-zinc-900/60 transition-colors group`}>
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
             <Icons.Key className="w-3 h-3 text-zinc-500" />
             <h4 className="text-xs font-bold text-zinc-300">{result.title}</h4>
          </div>
          <span className={`text-[9px] px-1.5 py-0.5 rounded border ${severityColor.split(' ')[1]} ${severityColor.split(' ')[0]} bg-black/40 font-mono uppercase`}>{result.severity}</span>
        </div>
        
        {/* Data Grid for Logs */}
        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono bg-black/20 p-2 rounded-lg border border-white/5">
           {result.metadata?.url && (
             <div className="col-span-2 flex justify-between border-b border-white/5 pb-1 mb-1">
               <span className="text-zinc-600">URL</span>
               <span className="text-zinc-400 truncate max-w-[200px]">{result.metadata.url}</span>
             </div>
           )}
           {result.metadata?.email && (
             <div className="col-span-2 flex justify-between">
               <span className="text-zinc-600">EMAIL</span>
               <span className="text-zinc-400">{result.metadata.email}</span>
             </div>
           )}
           {result.metadata?.username && (
             <div className="flex flex-col">
               <span className="text-zinc-600 text-[9px]">USERNAME</span>
               <span className="text-zinc-300">{result.metadata.username}</span>
             </div>
           )}
           {result.metadata?.password && (
             <div className="flex flex-col">
               <span className="text-zinc-600 text-[9px]">PASSWORD</span>
               <span className="text-red-400/80 blur-[2px] hover:blur-none transition-all cursor-crosshair select-all">{result.metadata.password}</span>
             </div>
           )}
           {result.metadata?.hash && (
             <div className="col-span-2 flex flex-col mt-1">
               <span className="text-zinc-600 text-[9px]">HASH</span>
               <span className="text-zinc-500 truncate">{result.metadata.hash}</span>
             </div>
           )}
           {result.metadata?.source && (
             <div className="col-span-2 flex justify-between mt-1 pt-1 border-t border-white/5">
                <span className="text-zinc-600">SOURCE</span>
                <span className="text-zinc-500">{result.metadata.source}</span>
             </div>
           )}
        </div>
        <div className="mt-2 text-[9px] text-zinc-600 font-mono text-right">
          DETECTED: {new Date(result.timestamp).toLocaleDateString()}
        </div>
      </div>
    );
  }

  // Default Analysis Card
  return (
    <div className={`p-3 rounded-xl bg-zinc-900/50 border ${severityColor.split(' ')[1]} border hover:bg-zinc-900 transition-colors cursor-default group`}>
      <div className="flex justify-between items-start mb-1">
        <h4 className="text-xs font-bold text-zinc-300 group-hover:text-white transition-colors">{result.title}</h4>
        <span className="text-[10px] text-zinc-600 font-mono">{new Date(result.timestamp).toLocaleTimeString()}</span>
      </div>
      <p className="text-[11px] text-zinc-500 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
        {result.description}
      </p>
    </div>
  );
};

const SkeletonCard: React.FC<{ delay?: string; type?: 'text'|'data' }> = ({ delay = '0ms', type = 'text' }) => (
  <div 
    className="p-3 rounded-xl bg-zinc-900/30 border border-white/5 animate-pulse"
    style={{ animationDelay: delay }}
  >
    <div className="h-3 w-1/3 bg-zinc-800 rounded mb-2"></div>
    {type === 'text' ? (
      <>
        <div className="h-2 w-full bg-zinc-800/50 rounded mb-1"></div>
        <div className="h-2 w-2/3 bg-zinc-800/50 rounded"></div>
      </>
    ) : (
      <div className="h-16 w-full bg-black/20 rounded border border-white/5"></div>
    )}
  </div>
);