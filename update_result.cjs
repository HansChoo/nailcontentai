const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

if (!content.includes("from 'motion/react'")) {
    content = content.replace(
      "import { Copy, Check, Info, Image as ImageIcon, Quote, Smile, MapPin, Video, Film, RefreshCw } from 'lucide-react';",
      "import { Copy, Check, Info, Image as ImageIcon, Quote, Smile, MapPin, Video, Film, RefreshCw, Sparkles, Cpu } from 'lucide-react';\nimport { motion, AnimatePresence } from 'motion/react';"
    );
}

// Update the Tabs
const tabStart = content.indexOf('{/* Platform Tabs */}');
const tabEnd = content.indexOf('{/* Raw Data Review Accordion */}');
if (tabStart > -1 && tabEnd > -1) {
  const newTabs = `
      {/* Platform Tabs */}
      <div className="flex flex-wrap gap-2 mb-4 border-b border-white/5 pb-4 relative z-10">
        {(Object.keys(platformConfig)).map(platform => {
          const config = platformConfig[platform];
          const isActive = activePlatform === platform;
          const hasData = !!data[platform];
          
          return (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              className={\`
                relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all overflow-hidden
                \${isActive ? 'text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}
              \`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className={\`relative z-10 w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black shadow-inner \${hasData ? config.bgClass : 'bg-slate-800'} \${hasData ? config.textClass : 'text-slate-500'}\`}>
                {config.icon}
              </span>
              <span className="relative z-10">{config.label}</span>
              {hasData && isActive && <Check className="w-3.5 h-3.5 text-green-400 ml-1 relative z-10" />}
            </button>
          );
        })}
      </div>
`;
  content = content.substring(0, tabStart) + newTabs + content.substring(tabEnd);
}

// Update Raw Data Details Accordion
content = content.replace(
  '<details className="group [&_summary::-webkit-details-marker]:hidden bg-slate-50 border border-slate-200 rounded-xl overflow-hidden transition-all duration-300">',
  '<details className="group [&_summary::-webkit-details-marker]:hidden bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden transition-all duration-500">'
);
content = content.replace(
  'text-slate-600 hover:bg-slate-100/50',
  'text-slate-400 hover:text-slate-200 hover:bg-white/5'
);
content = content.replace(
  'border-t border-slate-200',
  'border-t border-slate-700/50'
);
content = content.replace(
  /bg-white px-3 py-2 border border-slate-200/g,
  'bg-[#0B0F19] px-4 py-3 border border-slate-700/50 text-slate-300 shadow-inner'
);
content = content.replace(/text-slate-800 block mb-1/g, 'text-slate-300 block mb-1.5 text-xs tracking-wider');

// Update Loading State
const loadingStart = content.indexOf('{status === AppStatus.GENERATING_CONTENT ? (');
const emptyStart = content.indexOf(') : !currentData ? (');
if (loadingStart > -1 && emptyStart > -1) {
  const newLoading = `
      {status === AppStatus.GENERATING_CONTENT ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-indigo-500/20 shadow-2xl p-12 min-h-[500px] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
          
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mb-8 relative"
          >
            <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-indigo-400 rounded-full border-t-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
            </div>
          </motion.div>
          
          <h3 className="text-2xl font-extrabold text-white mb-3 tracking-tight">AI 엔진 가동 중...</h3>
          <p className="text-indigo-200/70 text-center max-w-sm mb-8 font-medium">
            최신 {platformConfig[activePlatform].label} 알고리즘과 트렌드를 실시간 분석하여 초안을 완벽한 글로 재구성하고 있습니다.
          </p>
          
          {/* Progress bar effect */}
          <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 15, ease: "circOut" }}
            />
          </div>
        </motion.div>
`;
  content = content.substring(0, loadingStart) + newLoading + content.substring(emptyStart);
}

// Update Empty State
const emptyEnd = content.indexOf(') : (');
if (emptyStart > -1 && emptyEnd > -1) {
  const newEmpty = `
      ) : !currentData ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center h-full bg-slate-900/30 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-xl p-12 min-h-[500px] relative overflow-hidden"
        >
          <div className="w-24 h-24 mb-8 rounded-3xl bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-500 shadow-inner">
            <span className="font-black text-4xl">{platformConfig[activePlatform].icon}</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">{platformConfig[activePlatform].label}용 AI 원고가 없습니다</h3>
          <p className="text-slate-400 text-center max-w-md mb-10 leading-relaxed">
            좌측에 입력하신 데이터를 바탕으로 {platformConfig[activePlatform].label} 플랫폼에 완벽하게 최적화된 콘텐츠를 즉시 생성할 수 있습니다.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGenerateClick}
            className={\`px-8 py-4 rounded-2xl font-bold text-white shadow-xl flex items-center gap-3 transition-colors \${platformConfig[activePlatform].bgClass}\`}
          >
            <Cpu className="w-5 h-5" />
            {platformConfig[activePlatform].label} 전용 원고 생성
          </motion.button>
        </motion.div>
`;
  content = content.substring(0, emptyStart) + newEmpty + content.substring(emptyEnd);
}

// Update Result Display Content wrappers
content = content.replace(
  '<div className="space-y-8">',
  '<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.1 }} className="space-y-8 relative z-10">'
);
content = content.replace(
  '{/* SEO Strategy Banner */}',
  '<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>\n          {/* SEO Strategy Banner */}'
);
content = content.replace(
  '{/* Reference Info Banner */}',
  '</motion.div>\n          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>\n          {/* Reference Info Banner */}'
);
content = content.replace(
  '{/* Title Output */}',
  '</motion.div>\n          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>\n          {/* Title Output */}'
);
content = content.replace(
  '{/* Body Content */}',
  '</motion.div>\n          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>\n          {/* Body Content */}'
);
content = content.replace(
  '{/* Hashtags */}',
  '</motion.div>\n          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>\n          {/* Hashtags */}'
);
content = content.replace(
  '</div>\n      )}',
  '</motion.div>\n        </motion.div>\n      )}'
);

// Style tweaks for the generated content to look good in dark mode
content = content.replace(/bg-blue-50/g, 'bg-indigo-500/10');
content = content.replace(/border-blue-100/g, 'border-indigo-500/20');
content = content.replace(/bg-blue-100/g, 'bg-indigo-500/20');
content = content.replace(/text-blue-600/g, 'text-indigo-400');
content = content.replace(/text-blue-900/g, 'text-indigo-300');
content = content.replace(/text-blue-800/g, 'text-indigo-200');

content = content.replace(/bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-sm text-slate-600/g, 'bg-slate-800/50 border border-slate-700/50 rounded-xl px-5 py-3 text-sm text-slate-400');
content = content.replace(/font-bold text-slate-700/g, 'font-bold text-slate-300');

// Card styling
content = content.replace(/bg-white rounded-xl border border-slate-200 shadow-sm/g, 'bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-2xl');
content = content.replace(/bg-slate-50 px-6 py-3 border-b border-slate-100/g, 'bg-slate-800/40 px-6 py-4 border-b border-slate-700/50');
content = content.replace(/bg-slate-200 text-slate-600/g, 'bg-slate-700 text-slate-300');
content = content.replace(/text-slate-900/g, 'text-white');
content = content.replace(/hover:bg-slate-50/g, 'hover:bg-slate-800/50');
content = content.replace(/text-slate-500/g, 'text-slate-400');
content = content.replace(/divide-slate-100/g, 'divide-slate-700/50');

// Markdown Content Area
content = content.replace(/prose-slate/g, 'prose-invert prose-indigo');
content = content.replace(/color: '#4b5563'/g, "color: '#94a3b8'");
content = content.replace(/borderLeft: '4px solid #d1d5db'/g, "borderLeft: '4px solid #6366f1'");
content = content.replace(/color: '#000'/g, "color: '#f8fafc'");
content = content.replace(/color: '#111'/g, "color: '#f1f5f9'");
content = content.replace(/color: '#222222'/g, "color: '#cbd5e1'");
content = content.replace(/borderTop: '1px solid #f1f5f9'/g, "borderTop: '1px solid #334155'");

// Markdown Custom Blocks
content = content.replace(/bg-slate-50 border-2 border-dashed border-slate-300/g, 'bg-slate-800/50 border-2 border-dashed border-slate-600');
content = content.replace(/bg-white rounded-full text-slate-400/g, 'bg-slate-700 rounded-full text-slate-300');
content = content.replace(/bg-amber-50 border border-amber-200/g, 'bg-amber-500/10 border border-amber-500/20');
content = content.replace(/text-amber-700/g, 'text-amber-400');
content = content.replace(/bg-green-50 text-green-600/g, 'bg-green-500/10 text-green-400');
content = content.replace(/text-slate-800/g, 'text-slate-200');

fs.writeFileSync('components/ResultDisplay.tsx', content);
