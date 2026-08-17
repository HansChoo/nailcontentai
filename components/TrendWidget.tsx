import React from 'react';
import { SeoTrend } from '../types';
import { TrendingUp, ExternalLink, RefreshCw } from 'lucide-react';

interface TrendWidgetProps {
  activePlatform: string;
  trend: SeoTrend | null;
  isLoading: boolean;
  onRefresh: () => void;
}

const platformNames: Record<string, string> = {
  naver: '네이버 블로그',
  wordpress: '워드프레스',
  tistory: '티스토리',
  blogspot: '구글 블로거',
  instagram: '인스타그램',
  threads: '스레드'
};

export const TrendWidget: React.FC<TrendWidgetProps> = ({ activePlatform, trend, isLoading, onRefresh }) => {
  if (isLoading) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/3 mb-3"></div>
        <div className="space-y-2">
          <div className="h-3 bg-slate-200 rounded w-full"></div>
          <div className="h-3 bg-slate-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (!trend) return null;

  const formatText = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-800">{part.slice(2, -2)}</strong>;
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-naver-light rounded-lg">
            <TrendingUp className="w-5 h-5 text-naver-dark" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">{platformNames[activePlatform] || '네이버'} 최신 로직 반영됨</h3>
            <p className="text-xs text-slate-500">최근 업데이트: {trend.timestamp}</p>
          </div>
        </div>
        <button 
          onClick={onRefresh}
          className="p-2 text-slate-400 hover:text-naver hover:bg-slate-100 rounded-full transition-all flex items-center gap-1 text-xs font-medium"
          title="수동으로 즉시 갱신하기"
        >
          <RefreshCw className="w-4 h-4" /> 갱신
        </button>
      </div>
      
      {trend.changes && (
         <div className="mb-4 bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-blue-800">
           <span className="font-bold block mb-1">💡 이전 대비 주요 변경사항:</span>
           <span className="leading-relaxed">{formatText(trend.changes)}</span>
         </div>
      )}

      <div className="text-sm text-slate-600 mb-4 leading-relaxed p-3 bg-slate-50 rounded-lg border border-slate-100">
         {trend.summary.length > 200 ? formatText(trend.summary.substring(0, 200) + "...") : formatText(trend.summary)}
      </div>

      {trend.sources.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {trend.sources.map((source, idx) => (
            <a 
              key={idx} 
              href={source.uri} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-naver transition-colors bg-white border border-slate-200 rounded-full px-3 py-1"
            >
              <ExternalLink className="w-3 h-3" />
              {source.title.length > 15 ? source.title.substring(0, 15) + "..." : source.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};