const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

const successStart = content.indexOf(') : (\n        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ staggerChildren: 0.1 }} className="space-y-8 relative z-10">');
if (successStart === -1) console.log("Not found!");

// Let's just find the empty state end.
const emptyEnd = content.indexOf(') : (');
if (emptyEnd > -1) {
  content = content.substring(0, emptyEnd) + `) : (
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }} 
          className="space-y-8 relative z-10"
        >
          {/* SEO Strategy Banner */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-indigo-500/10 rounded-3xl p-6 border border-indigo-500/20 flex items-start gap-4">
            <div className="bg-indigo-500/20 p-2.5 rounded-xl text-indigo-400 mt-0.5">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-indigo-300 mb-1.5 flex items-center gap-2">
                {platformConfig[activePlatform].label} 최적화 알고리즘 반영 완료
              </h4>
              <p className="text-sm text-indigo-200/80 leading-relaxed font-medium">
                {currentData.seoStrategy}
              </p>
            </div>
          </motion.div>

          {/* Reference Info Banner */}
          {currentData.referenceInfo && (
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl px-5 py-4 text-sm text-slate-400 flex items-center gap-3">
              <span className="font-bold text-slate-300 flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-amber-300" /> 공식 정보 기반 작성:</span>
              <span>{currentData.referenceInfo}</span>
            </motion.div>
          )}

          {/* Title Output */}
          {currentData.titles && typeof currentData.titles === 'object' && (
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden">
              <div className="bg-slate-800/40 px-6 py-4 border-b border-slate-700/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-300 text-sm">추천 제목 3종 (Title Options)</span>
                  <span className="text-[11px] bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full font-bold">최대 25~30자 권장</span>
                </div>
              </div>
              <div className="p-0 divide-y divide-slate-700/50">
                {[
                  { id: 'standard', label: '검색 노출 최적화 (Standard)', value: currentData.titles.standard || '제목 생성 오류' },
                  { id: 'emotional', label: '감성 자극형 (Emotional)', value: currentData.titles.emotional || '제목 생성 오류' },
                  { id: 'clickbait', label: '호기심 유발형 (Click-bait)', value: currentData.titles.clickbait || '제목 생성 오류' },
                ].map((item) => (
                  <div key={item.id} className="p-5 hover:bg-slate-800/50 transition-colors flex justify-between items-start group gap-4 relative overflow-hidden">
                    <div className="flex-1 relative z-10">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={\`text-[10px] font-black px-2 py-0.5 rounded-md \${platformConfig[activePlatform].bgClass} bg-opacity-20 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider\`}>{item.label}</span>
                        <span className="text-[11px] text-slate-500 font-bold">{item.value.length}자</span>
                      </div>
                      <h1 className="text-lg font-bold text-white leading-tight">
                        {item.value}
                      </h1>
                    </div>
                    <button 
                      onClick={() => handleCopyText(item.value, 'title-' + item.id)}
                      className="relative z-10 text-xs flex items-center gap-1.5 text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 py-2.5 px-4 border border-slate-600 hover:border-indigo-500 rounded-xl bg-slate-800 hover:bg-indigo-500/20 shadow-sm"
                    >
                      {copiedField === 'title-' + item.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copiedField === 'title-' + item.id ? '복사 완료' : '복사'}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Body Content */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden relative">
            <div className="bg-slate-800/40 px-6 py-4 border-b border-slate-700/50 flex justify-between items-center sticky top-0 z-20 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-300 text-sm">본문 (Body)</span>
                <span className="text-[11px] bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full font-bold">{getCharCount(currentData.content)}</span>
              </div>
              <button 
                onClick={() => handleCopyHtml('content')}
                className={\`text-sm font-bold flex items-center gap-2 px-5 py-2 rounded-xl text-white shadow-lg transition-all hover:scale-105 active:scale-95 \${platformConfig[activePlatform].bgClass}\`}
              >
                {copiedField === 'content' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedField === 'content' ? '복사 완료!' : '블로그 서식 그대로 복사'}
              </button>
            </div>
            
            {/* The Markdown Render Area */}
            <div className="p-8 prose prose-invert prose-indigo max-w-none relative z-10" id="markdown-content">
              <ReactMarkdown 
                components={{
                  blockquote: ({ children }) => (
                    <blockquote style={{ borderLeft: '4px solid #6366f1', paddingLeft: '16px', margin: '32px 0', color: '#94a3b8', fontSize: '1.05rem', wordBreak: 'keep-all', backgroundColor: 'rgba(99, 102, 241, 0.05)', padding: '16px 20px', borderRadius: '0 12px 12px 0' }}>
                      {children}
                    </blockquote>
                  ),
                  h2: ({ children }) => (
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f8fafc', marginTop: '48px', marginBottom: '20px', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#818cf8' }}>#</span> {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#f1f5f9', marginTop: '32px', marginBottom: '16px', letterSpacing: '-0.02em' }}>
                      {children}
                    </h3>
                  ),
                  hr: () => (
                    <hr style={{ border: 'none', borderTop: '1px dashed #334155', margin: '40px 0' }} />
                  ),
                  strong: ({ children }) => (
                    <strong style={{ fontWeight: '800', color: '#f8fafc', borderBottom: '2px solid rgba(99, 102, 241, 0.3)' }}>
                      {children}
                    </strong>
                  ),
                  p: ({ children }) => {
                    const text = String(children);
                    if (text.includes('[🎬 영상 GIF]')) { 
                       return (
                         <div className="my-8">
                           {currentData.attachedAssets?.gif ? (
                             <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl relative group">
                               <img src={currentData.attachedAssets.gif} alt="Video GIF" className="w-full h-auto max-w-[320px] mx-auto group-hover:scale-105 transition-transform duration-500" />
                               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 pointer-events-none">
                                 <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">AI 생동감 효과</span>
                               </div>
                             </div>
                           ) : null}
                         </div>
                       );
                    }
                    if (text.includes('[🎞️ 영상 캡처')) {
                      const currentImage = getCaptureImage(captureMarkerCount);
                      captureMarkerCount++;
                      return (
                        <div className="my-8 space-y-2">
                           {currentImage ? (
                             <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl relative group">
                               <img src={currentImage} alt="Video Capture" className="w-full h-auto group-hover:scale-105 transition-transform duration-500" />
                             </div>
                           ) : null}
                        </div>
                      );
                    }
                    if (text.includes('[📸 사진 가이드:')) { 
                       const contentStr = text.replace('[📸 사진 가이드:', '').replace(']', '');
                       return (
                         <div className="my-8 bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 group hover:border-indigo-500 hover:bg-indigo-500/10 transition-colors cursor-pointer relative overflow-hidden">
                           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
                           <div className="p-4 bg-slate-800/80 rounded-full text-indigo-400 group-hover:text-indigo-300 group-hover:scale-110 shadow-lg mb-1 transition-all relative z-10">
                             <ImageIcon className="w-6 h-6" />
                           </div>
                           <span className="text-sm font-bold text-slate-300 group-hover:text-white relative z-10">고품질 사진 첨부 위치</span>
                           <span className="text-xs text-slate-500 text-center max-w-sm relative z-10">{contentStr}</span>
                         </div>
                       );
                    }
                    if (text.includes('[😊 스티커:')) {
                      const contentStr = text.replace('[😊 스티커:', '').replace(']', '');
                      return (
                        <div className="my-6 flex justify-center">
                          <div className="px-5 py-2.5 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center gap-2 text-amber-400 text-sm font-bold shadow-lg shadow-amber-500/5">
                            <Smile className="w-4 h-4" />
                            <span>감성 추천 스티커: {contentStr}</span>
                          </div>
                        </div>
                      );
                    }
                    if (text.includes('[📍 지도:')) {
                      const contentStr = text.replace('[📍 지도:', '').replace(']', '');
                      return (
                        <div className="my-6 mx-4 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl shadow-xl flex items-center gap-4">
                          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs text-slate-500 font-bold mb-0.5">스마트블록 지도 첨부 권장</span>
                            <span className="text-sm font-extrabold text-white">{contentStr}</span>
                          </div>
                        </div>
                      );
                    }
                    return <p style={{ marginBottom: '28px', lineHeight: '1.85', color: '#cbd5e1', fontSize: '1.05rem', wordBreak: 'keep-all' }}>{children}</p>;
                  }
                }}
              >
                {currentData.content}
              </ReactMarkdown>
            </div>
          </motion.div>
          
          {/* Hashtags */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-2xl p-7 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <span className="font-extrabold text-white text-sm mb-4 flex items-center gap-2 relative z-10">
              <Hash className="w-4 h-4 text-indigo-400" />
              스마트 노출 추천 해시태그
            </span>
            <div className="flex flex-wrap gap-2 relative z-10">
              {currentData.hashtags.map((tag, index) => (
                <span key={index} className="text-sm font-bold text-slate-300 bg-slate-800/80 border border-slate-700 hover:border-indigo-500 hover:bg-indigo-500/20 transition-colors px-4 py-1.5 rounded-full cursor-pointer shadow-sm">
                  {tag.startsWith('#') ? tag : \`#\${tag}\`}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
`;
  fs.writeFileSync('components/ResultDisplay.tsx', content);
}
