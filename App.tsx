import React, { useState, useEffect } from 'react';
import { InputSection } from './components/InputSection';
import { ResultDisplay } from './components/ResultDisplay';
import { TrendWidget } from './components/TrendWidget';
import { BlogPostParams, GeneratedBlog, AppStatus, SeoTrend, Platform } from './types';
import { fetchLatestSeoTrends, generateBlogPost } from './services/geminiService';
import { Menu, X, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  // State
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [params, setParams] = useState<BlogPostParams>(() => {
    // Load from cache on init
    const saved = localStorage.getItem('BLOG_PARAMS_CACHE');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse cached params');
      }
    }
    return {
      mainKeyword: '',
      subKeywords: '',
      draft: '',
    };
  });
  const [generatedData, setGeneratedData] = useState<Partial<Record<Platform, GeneratedBlog>>>({});
  const [seoTrends, setSeoTrends] = useState<Partial<Record<Platform, SeoTrend>>>({});
  const [activePlatform, setActivePlatform] = useState<Platform>('naver');

  // Auto-save params
  useEffect(() => {
    localStorage.setItem('BLOG_PARAMS_CACHE', JSON.stringify(params));
  }, [params]);
  
  // Mobile menu state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const CACHE_KEY = 'SEO_TREND_CACHE';
  const CACHE_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours

  // Handlers
  const handleInputChange = (field: keyof BlogPostParams, value: any) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  const getCachedTrend = (platform: Platform): SeoTrend | null => {
    const cached = localStorage.getItem(`${CACHE_KEY}_${platform}`);
    if (cached) {
      try {
        const { trend, savedAt } = JSON.parse(cached);
        if (Date.now() - savedAt < CACHE_EXPIRY_MS) {
          return trend;
        }
      } catch (e) {
        console.error("Cache parsing error", e);
      }
    }
    return null;
  };

  const fetchTrends = async (platform: Platform, forceRefresh = false) => {
    setStatus(AppStatus.FETCHING_TRENDS);
    try {
      const oldTrend = getCachedTrend(platform) || undefined;
      const trend = await fetchLatestSeoTrends(forceRefresh ? oldTrend : undefined, platform);
      
      localStorage.setItem(`${CACHE_KEY}_${platform}`, JSON.stringify({
        trend,
        savedAt: Date.now()
      }));
      
      setSeoTrends(prev => ({ ...prev, [platform]: trend }));
      setStatus(AppStatus.IDLE);
      return trend;
    } catch (error) {
      console.error(error);
      setStatus(AppStatus.ERROR);
      return null;
    }
  };

  const handleSubmit = async (platform: Platform = activePlatform) => {
    if (!params.mainKeyword) return;
    
    try {
      setActivePlatform(platform);
      setIsSidebarOpen(false); // Close sidebar on mobile when submitting
      
      // Step 1: Check if we have trends in memory or cache
      let currentTrend = seoTrends[platform] || getCachedTrend(platform);
      
      if (!currentTrend) {
        // If completely empty, fetch new
        setStatus(AppStatus.FETCHING_TRENDS);
        currentTrend = await fetchTrends(platform) || undefined;
      } else if (!seoTrends[platform]) {
        // If we found it in cache but not in state, just set the state
        setSeoTrends(prev => ({ ...prev, [platform]: currentTrend }));
      }

      if (!currentTrend) throw new Error("No trend data");

      // Step 2: Generate Content
      setStatus(AppStatus.GENERATING_CONTENT);
      const result = await generateBlogPost(params, currentTrend, platform);
      setGeneratedData(prev => ({ ...prev, [platform]: result }));
      setStatus(AppStatus.SUCCESS);

    } catch (error) {
      console.error(error);
      setStatus(AppStatus.ERROR);
    }
  };

  const handleGenerateForPlatform = async (platform: Platform) => {
    await handleSubmit(platform);
  };

  // Initial load effect
  useEffect(() => {
    const cached = getCachedTrend('naver');
    if (cached) {
      setSeoTrends(prev => ({ ...prev, naver: cached }));
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-900">
      
      {/* Header */}
      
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
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar (Input) */}
        <aside 
          className={`
            fixed md:relative z-10 w-full md:w-[400px] h-[calc(100vh-64px)] bg-white transition-transform duration-300 ease-in-out border-r border-slate-200
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <InputSection activePlatform={activePlatform} params={params}
            onChange={handleInputChange} 
            onSubmit={handleSubmit}
            isLoading={status === AppStatus.FETCHING_TRENDS || status === AppStatus.GENERATING_CONTENT}
            isProcessingVideo={status === AppStatus.PROCESSING_VIDEO}
            onVideoProcessingStart={() => setStatus(AppStatus.PROCESSING_VIDEO)}
            onVideoProcessingEnd={() => setStatus(AppStatus.IDLE)}
          />
        </aside>

        {/* Backdrop for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-0 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Preview Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative bg-[#0B0F19]">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-4xl mx-auto">
            
            {/* SEO Trend Widget */}
            <div className="mb-6">
              <TrendWidget 
                activePlatform={activePlatform}
                trend={seoTrends[activePlatform] || null} 
                isLoading={status === AppStatus.FETCHING_TRENDS} 
                onRefresh={() => fetchTrends(activePlatform, true)}
              />
            </div>

            {/* Status Messages */}
            {status === AppStatus.FETCHING_TRENDS && (
              <div className="flex flex-col items-center justify-center py-12 text-slate-500 animate-pulse">
                <p className="text-lg font-medium mb-2">최신 네이버 로직을 분석하고 있습니다...</p>
                <p className="text-sm">SmartBlock, C-Rank, D.I.A.+ 업데이트 확인 중</p>
              </div>
            )}

            {status === AppStatus.PROCESSING_VIDEO && (
               <div className="flex flex-col items-center justify-center py-12 text-slate-500 animate-pulse">
                <p className="text-lg font-medium mb-2">영상을 분석하고 GIF를 생성 중입니다...</p>
                <p className="text-sm">수백 MB 대용량 영상도 브라우저에서 안전하게 처리됩니다.</p>
              </div>
            )}

            {status === AppStatus.GENERATING_CONTENT && (
              <div className="flex flex-col items-center justify-center py-12 text-naver animate-pulse">
                <p className="text-lg font-medium mb-2">분석된 로직과 영상을 바탕으로 글을 작성하고 있습니다...</p>
                <p className="text-sm text-slate-500">레퍼런스 스타일 및 키워드 최적화 중</p>
              </div>
            )}

            {status === AppStatus.ERROR && (
              <div className="flex flex-col items-center justify-center py-12 text-red-500">
                <p className="text-lg font-medium mb-2">오류가 발생했습니다.</p>
                <p className="text-sm text-slate-500">API 키가 유효한지 확인하거나 잠시 후 다시 시도해주세요.</p>
              </div>
            )}

            {/* Result */}
            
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

          </div>
        </main>
      </div>
    </div>
  );
};

export default App;