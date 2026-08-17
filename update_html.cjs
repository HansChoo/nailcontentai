const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace('class="bg-slate-50 text-slate-900 font-sans antialiased h-screen overflow-hidden"', 'class="bg-[#0B0F19] text-slate-200 font-sans antialiased h-screen overflow-hidden"');
html = html.replace('background: #f1f1f1;', 'background: #0B0F19;');
html = html.replace('background: #ccc;', 'background: #334155;');
html = html.replace('background: #999;', 'background: #6366f1;');

fs.writeFileSync('index.html', html);
