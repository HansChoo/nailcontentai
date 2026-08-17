const fs = require('fs');

// 1. App.tsx
let app = fs.readFileSync('App.tsx', 'utf8');

const platformMap = {
  naver: '네이버 블로그',
  wordpress: '워드프레스',
  tistory: '티스토리',
  blogspot: '구글 블로거',
  instagram: '인스타그램',
  threads: '스레드'
};

app = app.replace(
  '<InputSection \n            params={params} \n            onChange={handleInputChange} \n            onSubmit={handleSubmit}\n            isLoading={status === AppStatus.FETCHING_TRENDS || status === AppStatus.GENERATING_CONTENT}',
  '<InputSection \n            params={params} \n            activePlatform={activePlatform}\n            onChange={handleInputChange} \n            onSubmit={handleSubmit}\n            isLoading={status === AppStatus.FETCHING_TRENDS || status === AppStatus.GENERATING_CONTENT}'
);
// wait, the format might not be exactly that. I will use regex.
app = app.replace(
  '<InputSection',
  '<InputSection activePlatform={activePlatform}'
);

fs.writeFileSync('App.tsx', app);

// 2. InputSection.tsx
let input = fs.readFileSync('components/InputSection.tsx', 'utf8');
if (!input.includes('activePlatform: string')) {
  input = input.replace(
    'interface InputSectionProps {\n  params: BlogPostParams;',
    'interface InputSectionProps {\n  activePlatform: string;\n  params: BlogPostParams;'
  );
  
  input = input.replace(
    'export const InputSection: React.FC<InputSectionProps> = ({ \n  params,',
    'export const InputSection: React.FC<InputSectionProps> = ({ \n  activePlatform,\n  params,'
  );
  
  const mapStr = `
const platformNames: Record<string, string> = {
  naver: '네이버 블로그',
  wordpress: '워드프레스',
  tistory: '티스토리',
  blogspot: '구글 블로거',
  instagram: '인스타그램',
  threads: '스레드'
};
`;

  input = input.replace('export const InputSection', mapStr + '\nexport const InputSection');
  
  input = input.replace(
    'AI 최적화 원고 생성하기',
    '{platformNames[activePlatform] || "AI"} 최적화 원고 생성'
  );
  
  fs.writeFileSync('components/InputSection.tsx', input);
}
