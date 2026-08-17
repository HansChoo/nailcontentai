const fs = require('fs');

let code = fs.readFileSync('components/TrendWidget.tsx', 'utf8');

const searchProps = `interface TrendWidgetProps {
  trend: SeoTrend | null;
  isLoading: boolean;
  onRefresh: () => void;
}`;
const replaceProps = `interface TrendWidgetProps {
  activePlatform: string;
  trend: SeoTrend | null;
  isLoading: boolean;
  onRefresh: () => void;
}`;
code = code.replace(searchProps, replaceProps);

const searchFunc = `export const TrendWidget: React.FC<TrendWidgetProps> = ({ trend, isLoading, onRefresh }) => {`;
const replaceFunc = `const platformNames: Record<string, string> = {
  naver: '네이버 블로그',
  wordpress: '워드프레스',
  tistory: '티스토리',
  blogspot: '구글 블로거',
  instagram: '인스타그램',
  threads: '스레드'
};

export const TrendWidget: React.FC<TrendWidgetProps> = ({ activePlatform, trend, isLoading, onRefresh }) => {`;
code = code.replace(searchFunc, replaceFunc);

const searchTitle = `<h3 className="font-bold text-slate-800 text-sm">네이버 SEO 최신 로직 반영됨</h3>`;
const replaceTitle = `<h3 className="font-bold text-slate-800 text-sm">{platformNames[activePlatform] || '네이버'} 최신 로직 반영됨</h3>`;
code = code.replace(searchTitle, replaceTitle);

fs.writeFileSync('components/TrendWidget.tsx', code);

let app = fs.readFileSync('App.tsx', 'utf8');
const searchTrend = `<TrendWidget 
                trend={seoTrends[activePlatform] || null}`;
const replaceTrend = `<TrendWidget 
                activePlatform={activePlatform}
                trend={seoTrends[activePlatform] || null}`;
app = app.replace(searchTrend, replaceTrend);
// Just in case formatting is different
app = app.replace(/<TrendWidget\s+trend=/g, '<TrendWidget activePlatform={activePlatform} trend=');
fs.writeFileSync('App.tsx', app);
