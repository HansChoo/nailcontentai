const fs = require('fs');
let content = fs.readFileSync('App.tsx', 'utf8');

const headerStart = content.indexOf('<header');
const headerEnd = content.indexOf('</header>') + 9;

if (headerStart > -1 && headerEnd > -1) {
  let headerHTML = content.substring(headerStart, headerEnd);
  
  // Replace Logo text and icon
  headerHTML = headerHTML.replace(
    /<div className="w-8 h-8 bg-naver rounded text-white flex items-center justify-center font-bold text-lg">N<\/div>/,
    '<div className="w-8 h-8 bg-slate-800 rounded-lg text-white flex items-center justify-center font-bold text-lg"><Sparkles className="w-4 h-4 text-amber-300" /></div>'
  );
  
  headerHTML = headerHTML.replace(
    /<span className="font-bold text-xl text-slate-800 tracking-tight">Blog AI Master<\/span>/,
    '<span className="font-bold text-xl text-slate-800 tracking-tight">Hema Studio Content AI</span>'
  );
  
  const newContent = content.substring(0, headerStart) + headerHTML + content.substring(headerEnd);
  fs.writeFileSync('App.tsx', newContent);
  console.log("App.tsx updated");
}
