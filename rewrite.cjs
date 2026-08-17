const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

// Replace the top level checking logic and return structure
content = content.replace(/if \(\!data\) \{\s*return \([\s\S]*?\);\s*\}/, '');

const returnStartIdx = content.indexOf('return (');
const returnEndIdx = content.lastIndexOf(');');

const newReturn = `
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      
      {/* Platform Tabs */}
      <div className="flex flex-wrap gap-2 mb-2 border-b border-slate-200 pb-4">
        {(Object.keys(platformConfig)).map(platform => {
          const config = platformConfig[platform];
          const isActive = activePlatform === platform;
          const hasData = !!data[platform];
          
          return (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              className={\`
                flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all
                \${isActive ? 'bg-slate-800 text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}
              \`}
            >
              <span className={\`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black \${hasData ? config.bgClass : 'bg-slate-200'} \${hasData ? config.textClass : 'text-slate-400'}\`}>
                {config.icon}
              </span>
              {config.label}
              {hasData && isActive && <Check className="w-3 h-3 text-green-400 ml-1" />}
            </button>
          );
        })}
      </div>

      {status === AppStatus.GENERATING_CONTENT ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-white rounded-2xl border border-slate-100 shadow-sm p-10 min-h-[400px]">
          <RefreshCw className="w-10 h-10 animate-spin text-slate-300 mb-4" />
          <p className="font-bold text-slate-700">원고를 작성하고 있습니다...</p>
        </div>
      ) : !currentData ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-white rounded-2xl border border-slate-100 shadow-sm p-10 min-h-[400px]">
          <div className="w-20 h-20 mb-6 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300">
            <span className="font-black text-3xl">{platformConfig[activePlatform].icon}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">{platformConfig[activePlatform].label}용 원고가 없습니다</h3>
          <p className="text-slate-500 text-center max-w-md mb-6">
            현재 작성된 데이터를 바탕으로 {platformConfig[activePlatform].label}에 최적화된 콘텐츠를 생성할 수 있습니다.
          </p>
          <button 
            onClick={handleGenerateClick}
            className={\`px-6 py-3 rounded-xl font-bold text-white shadow-sm transition-all hover:scale-105 active:scale-95 \${platformConfig[activePlatform].bgClass}\`}
          >
            {platformConfig[activePlatform].label} 최적화 원고 생성하기
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* SEO Strategy Banner */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 flex items-start gap-4">
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-2">
                {platformConfig[activePlatform].label} 최적화 알고리즘 반영 완료
              </h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                {currentData.seoStrategy}
              </p>
            </div>
          </div>

          {/* Reference Info Banner */}
          {currentData.referenceInfo && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-sm text-slate-600 flex items-center gap-2">
              <span className="font-bold text-slate-700">참고한 공식 정보:</span>
              <span>{currentData.referenceInfo}</span>
            </div>
          )}

          {/* Title Output */}
          {currentData.titles && typeof currentData.titles === 'object' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-700 text-sm">추천 제목 3종 (Title Options)</span>
                  <span className="text-[11px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">최대 25~30자 권장</span>
                </div>
              </div>
              <div className="p-0 divide-y divide-slate-100">
                {[
                  { id: 'standard', label: '검색 노출 최적화 (Standard)', value: currentData.titles.standard || '제목 생성 오류' },
                  { id: 'emotional', label: '감성 자극형 (Emotional)', value: currentData.titles.emotional || '제목 생성 오류' },
                  { id: 'clickbait', label: '호기심 유발형 (Click-bait)', value: currentData.titles.clickbait || '제목 생성 오류' },
                ].map((item) => (
                  <div key={item.id} className="p-5 hover:bg-slate-50 transition-colors flex justify-between items-start group gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={\`text-xs font-bold px-2 py-0.5 rounded-md \${platformConfig[activePlatform].bgClass} bg-opacity-10 text-slate-800\`}>{item.label}</span>
                        <span className="text-[11px] text-slate-400">{item.value.length}자</span>
                      </div>
                      <h1 className="text-lg font-bold text-slate-900 leading-tight">
                        {item.value}
                      </h1>
                    </div>
                    <button 
                      onClick={() => handleCopyText(item.value, 'title-' + item.id)}
                      className="text-xs flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 py-2 px-3 border border-slate-200 rounded-lg bg-white shadow-sm"
                    >
                      {copiedField === 'title-' + item.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      {copiedField === 'title-' + item.id ? '복사됨' : '복사'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Body Content */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-700 text-sm">본문 (Body)</span>
                <span className="text-[11px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{getCharCount(currentData.content)}</span>
              </div>
              <button 
                onClick={() => handleCopyHtml('content')}
                className={\`text-sm font-bold flex items-center gap-2 px-4 py-1.5 rounded-lg text-white transition-all \${platformConfig[activePlatform].bgClass}\`}
              >
                {copiedField === 'content' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedField === 'content' ? '복사 완료!' : '블로그 서식 그대로 복사'}
              </button>
            </div>
            
            {/* The Markdown Render Area */}
            <div className="p-8 prose prose-slate max-w-none" id="markdown-content">
              <ReactMarkdown 
                components={{
                  blockquote: ({ children }) => (
                    <blockquote style={{ borderLeft: '4px solid #d1d5db', paddingLeft: '16px', margin: '32px 0', color: '#4b5563', fontSize: '1.05rem', wordBreak: 'keep-all' }}>
                      {children}
                    </blockquote>
                  ),
                  h2: ({ children }) => (
                    <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#000', marginTop: '48px', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#111', marginTop: '32px', marginBottom: '16px', letterSpacing: '-0.02em' }}>
                      {children}
                    </h3>
                  ),
                  hr: () => (
                    <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '40px 0' }} />
                  ),
                  strong: ({ children }) => (
                    <strong style={{ fontWeight: '800', color: '#000' }}>
                      {children}
                    </strong>
                  ),
                  p: ({ children }) => {
                    const text = String(children);
                    if (text.includes('[🎬 영상 GIF]')) { 
                       return (
                         <div className="my-6">
                           {currentData.attachedAssets?.gif ? (
                             <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
                               <img src={currentData.attachedAssets.gif} alt="Video GIF" className="w-full h-auto max-w-[320px] mx-auto" />
                             </div>
                           ) : null}
                         </div>
                       );
                    }
                    if (text.includes('[🎞️ 영상 캡처')) {
                      const currentImage = getCaptureImage(captureMarkerCount);
                      captureMarkerCount++;
                      return (
                        <div className="my-6 space-y-2">
                           {currentImage ? (
                             <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                               <img src={currentImage} alt="Video Capture" className="w-full h-auto" />
                             </div>
                           ) : null}
                        </div>
                      );
                    }
                    if (text.includes('[📸 사진 가이드:')) { 
                       const contentStr = text.replace('[📸 사진 가이드:', '').replace(']', '');
                       return (
                         <div className="my-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center gap-2 group hover:border-naver hover:bg-naver-light/20 transition-colors cursor-pointer">
                           <div className="p-3 bg-white rounded-full text-slate-400 group-hover:text-naver shadow-sm mb-1">
                             <ImageIcon className="w-6 h-6" />
                           </div>
                           <span className="text-sm font-bold text-slate-700 group-hover:text-naver-dark">사진 삽입 위치</span>
                           <span className="text-xs text-slate-500 text-center max-w-sm">{contentStr}</span>
                         </div>
                       );
                    }
                    if (text.includes('[😊 스티커:')) {
                      const contentStr = text.replace('[😊 스티커:', '').replace(']', '');
                      return (
                        <div className="my-4 flex justify-center">
                          <div className="px-4 py-2 bg-amber-50 border border-amber-200 rounded-full flex items-center gap-2 text-amber-700 text-sm font-medium">
                            <Smile className="w-4 h-4" />
                            <span>스티커 추천: {contentStr}</span>
                          </div>
                        </div>
                      );
                    }
                    if (text.includes('[📍 지도:')) {
                      const contentStr = text.replace('[📍 지도:', '').replace(']', '');
                      return (
                        <div className="my-4 mx-4 p-3 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center gap-3">
                          <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs text-slate-400">지도 첨부</span>
                            <span className="text-sm font-bold text-slate-800">{contentStr}</span>
                          </div>
                        </div>
                      );
                    }
                    return <p style={{ marginBottom: '24px', lineHeight: '1.8', color: '#222222', fontSize: '16px', wordBreak: 'keep-all' }}>{children}</p>;
                  }
                }}
              >
                {currentData.content}
              </ReactMarkdown>
            </div>
          </div>
          
          {/* Hashtags */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <span className="font-bold text-slate-700 text-sm mb-3 block">추천 해시태그</span>
            <div className="flex flex-wrap gap-2">
              {currentData.hashtags.map((tag, index) => (
                <span key={index} className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                  {tag.startsWith('#') ? tag : \`#\${tag}\`}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
`;

const finalContent = content.substring(0, returnStartIdx) + newReturn + "\n};\n";
// fix any references to data. attachedAssets
const regex = /data\.attachedAssets/g;
fs.writeFileSync('components/ResultDisplay.tsx', finalContent.replace(regex, 'currentData?.attachedAssets'));

