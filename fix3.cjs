const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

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
  fs.writeFileSync('components/ResultDisplay.tsx', content);
}
