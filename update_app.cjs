const fs = require('fs');

// 1. Update App.tsx
let appContent = fs.readFileSync('App.tsx', 'utf8');

if (!appContent.includes("from 'motion/react'")) {
    appContent = appContent.replace(
      "import { Menu, X, Sparkles } from 'lucide-react';",
      "import { Menu, X, Sparkles, Zap } from 'lucide-react';\nimport { motion, AnimatePresence } from 'motion/react';"
    );
}

// Replace Header with dark AI theme
const headerStart = appContent.indexOf('<header');
const headerEnd = appContent.indexOf('</header>') + 9;
if (headerStart > -1 && headerEnd > -1) {
  const newHeader = `
      <header className="flex-shrink-0 h-16 bg-slate-950 border-b border-white/10 flex items-center justify-between px-6 z-20 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Hema Studio Content AI
          </span>
        </div>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative z-10"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </button>

        <div className="hidden md:flex items-center gap-4 text-sm text-slate-400 relative z-10">
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> Google Gemini 3.0 Pro Powered</span>
          <span className="px-2.5 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold rounded-full text-[10px] tracking-wider uppercase">Beta</span>
        </div>
      </header>`;
  appContent = appContent.substring(0, headerStart) + newHeader + appContent.substring(headerEnd);
}

// Replace general background
appContent = appContent.replace(
  '<div className="flex flex-col h-screen bg-slate-100">',
  '<div className="flex flex-col h-screen bg-slate-900">'
);
// Make main area background darker
appContent = appContent.replace(
  '<main className="flex-1 overflow-y-auto p-4 md:p-8 relative">',
  '<main className="flex-1 overflow-y-auto p-4 md:p-8 relative bg-[#0B0F19]">\n          <div className="absolute inset-0 bg-[url(\'https://grainy-gradients.vercel.app/noise.svg\')] opacity-20 pointer-events-none mix-blend-overlay"></div>\n          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />'
);

// Add AnimatePresence around ResultDisplay
appContent = appContent.replace(
  /\{\(status === AppStatus\.SUCCESS \|\| status === AppStatus\.IDLE\) && \(\s*<ResultDisplay[\s\S]*?\/>\s*\)\}/,
  `
            <AnimatePresence mode="wait">
              {(status === AppStatus.SUCCESS || status === AppStatus.IDLE) && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ResultDisplay 
                    data={generatedData} 
                    activePlatform={activePlatform}
                    setActivePlatform={setActivePlatform}
                    onGeneratePlatform={handleGenerateForPlatform}
                    status={status} 
                    params={params}
                  />
                </motion.div>
              )}
            </AnimatePresence>
`
);

fs.writeFileSync('App.tsx', appContent);

