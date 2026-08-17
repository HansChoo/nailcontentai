const fs = require('fs');

let app = fs.readFileSync('App.tsx', 'utf8');
app = app.replace('<InputSection activePlatform={activePlatform} \n              params={params} \n              activePlatform={activePlatform}', '<InputSection \n              params={params} \n              activePlatform={activePlatform}');
fs.writeFileSync('App.tsx', app);

let content = fs.readFileSync('components/InputSection.tsx', 'utf8');
content = content.replace(
  '<div className="p-6 border-t border-white/5 bg-slate-900/50 backdrop-blur-md relative z-10">\n        \n      </div>',
  `<div className="p-6 border-t border-white/5 bg-slate-900/50 backdrop-blur-md relative z-10">
        <motion.button
          whileHover={{ scale: (!params.mainKeyword.trim() || !params.draft.trim() || isLoading || isProcessingVideo) ? 1 : 1.02 }}
          whileTap={{ scale: (!params.mainKeyword.trim() || !params.draft.trim() || isLoading || isProcessingVideo) ? 1 : 0.98 }}
          onClick={onSubmit}
          disabled={!params.mainKeyword.trim() || !params.draft.trim() || isLoading || isProcessingVideo}
          className={\`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-xl flex items-center justify-center gap-2 transition-all \${
            !params.mainKeyword.trim() || !params.draft.trim() || isLoading || isProcessingVideo
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none border border-slate-700/50'
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/25 border border-white/10'
          }\`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              AI 엔진 분석 및 작성 중...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5 text-amber-300" />
              {platformNames[activePlatform] || "AI"} 최적화 원고 생성
            </>
          )}
        </motion.button>
      </div>`
);
fs.writeFileSync('components/InputSection.tsx', content);
