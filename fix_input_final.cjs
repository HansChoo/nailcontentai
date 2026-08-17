const fs = require('fs');
let code = `import React, { useRef } from 'react';
import { BlogPostParams } from '../types';
import { Edit3, Hash, Video, FileText, Sparkles, X, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { processVideoFile } from '../utils/videoUtils';

const platformNames: Record<string, string> = {
  naver: '네이버 블로그',
  wordpress: '워드프레스',
  tistory: '티스토리',
  blogspot: '구글 블로거',
  instagram: '인스타그램',
  threads: '스레드'
};

interface InputSectionProps {
  activePlatform: string;
  params: BlogPostParams;
  onChange: (field: keyof BlogPostParams, value: any) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isProcessingVideo?: boolean;
  onVideoProcessingStart?: () => void;
  onVideoProcessingEnd?: () => void;
}

export const InputSection: React.FC<InputSectionProps> = ({ 
  activePlatform,
  params,
  onChange,
  onSubmit,
  isLoading,
  isProcessingVideo,
  onVideoProcessingStart,
  onVideoProcessingEnd
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 500 * 1024 * 1024) {
      if(!confirm("영상 용량이 큽니다(500MB+). 브라우저 성능에 따라 처리가 느릴 수 있습니다. 계속하시겠습니까?")) {
        if(fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
    }

    if (onVideoProcessingStart) onVideoProcessingStart();

    try {
      const { gif, captures } = await processVideoFile(file);
      onChange('videoAssets', { gif, captures });
    } catch (error) {
      console.error("Video processing failed", error);
      alert("영상 처리 중 오류가 발생했습니다.");
    } finally {
      if (onVideoProcessingEnd) onVideoProcessingEnd();
    }
  };

  const clearVideo = () => {
    onChange('videoAssets', undefined);
    if(fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 border-r border-white/5 overflow-y-auto text-slate-300 shadow-2xl">
      <div className="p-6 border-b border-white/10 bg-slate-900/50 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2 relative z-10">
          <div className="p-1.5 bg-indigo-500/20 rounded-lg border border-indigo-500/30"><Edit3 className="w-4 h-4 text-indigo-400" /></div>
          작성 설정
        </h2>
        <p className="text-sm text-slate-400 mt-1 relative z-10">
          선택한 매체의 로직에 맞춘 최적화 원고 생성을 위한 기본 정보를 입력해주세요.
        </p>
      </div>

      <div className="p-6 space-y-6 flex-1">
        {/* Main Keyword */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1">
            <Hash className="w-4 h-4 text-indigo-400" /> 메인 키워드 (필수)
          </label>
          <input
            type="text"
            value={params.mainKeyword}
            onChange={(e) => onChange('mainKeyword', e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-white outline-none transition-all placeholder:text-slate-600 shadow-inner"
          />
        </div>

        {/* Sub Keywords */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1">
            <Hash className="w-4 h-4 text-slate-400" /> 서브 키워드
          </label>
          <input
            type="text"
            value={params.subKeywords}
            onChange={(e) => onChange('subKeywords', e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-white outline-none transition-all placeholder:text-slate-600 shadow-inner"
          />
        </div>

        {/* Video Upload */}
        <div className="space-y-2">
           <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1">
            <Video className="w-4 h-4 text-slate-400" /> 영상 첨부 (선택)
          </label>
          
          {!params.videoAssets && !isProcessingVideo && (
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="video-upload"
              />
              <label 
                htmlFor="video-upload"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-slate-700 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/5 transition-colors text-slate-400 text-sm"
              >
                <Video className="w-5 h-5" />
                <span>영상 업로드 (자동 GIF/캡처 생성)</span>
              </label>
              <p className="text-xs text-slate-400 mt-1 pl-1">* 대용량 영상도 업로드 없이 브라우저에서 바로 처리됩니다.</p>
            </div>
          )}

          {isProcessingVideo && (
             <div className="w-full px-4 py-4 bg-slate-900 border border-slate-700/50 rounded-xl flex items-center justify-center gap-3">
               <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
               <span className="text-sm text-slate-400 font-medium">영상 분석 및 GIF 생성 중...</span>
             </div>
          )}

          {params.videoAssets && (
            <div className="w-full p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-indigo-400 flex items-center gap-1">
                  <Video className="w-3 h-3" /> 영상 처리 완료
                </span>
                <button onClick={clearVideo} className="text-slate-400 hover:text-red-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="col-span-1 aspect-square rounded overflow-hidden border border-slate-700 relative group">
                  <img src={params.videoAssets.gif} alt="GIF" className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 right-0 bg-black/60 text-white text-[10px] px-1">GIF</span>
                </div>
                {params.videoAssets.captures.map((cap, i) => (
                  <div key={i} className="col-span-1 aspect-square rounded overflow-hidden border border-slate-700">
                     <img src={cap} alt={\`Capture \${i}\`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Draft/Notes */}
        <div className="space-y-2">
          <div className="flex flex-col gap-1.5 mb-2">
            <label className="text-sm font-semibold text-slate-200 flex items-center gap-1">
              <FileText className="w-4 h-4 text-slate-400" /> 고객 사연 / 촬영 현장 내용 (필수)
            </label>
            <div className="self-start">
              <span className="text-[10px] bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded flex items-center font-bold">
                <Sparkles className="w-3 h-3 mr-1" /> hemastudio.com 자동 연동됨
              </span>
            </div>
          </div>
          <textarea
            value={params.draft}
            onChange={(e) => onChange('draft', e.target.value)}
            className="w-full h-24 px-4 py-3 bg-slate-900 border border-slate-700/50 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-white outline-none transition-all placeholder:text-slate-600 shadow-inner resize-none"
          />
        </div>
      </div>
    </div>
  );
};
`;
fs.writeFileSync('components/InputSection.tsx', code);
