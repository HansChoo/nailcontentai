const fs = require('fs');

let content = fs.readFileSync('components/InputSection.tsx', 'utf8');

// Replace the label structure
content = content.replace(
  '<label className="block text-sm font-semibold text-slate-200 flex items-center gap-1 justify-between">\n            <div className="flex items-center gap-1">\n              <FileText className="w-4 h-4 text-slate-400" /> 고객 사연 / 촬영 현장 내용 (필수)\n            </div>\n            <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded flex items-center font-normal">\n              <Sparkles className="w-3 h-3 mr-1" /> hemastudio.com 자동 연동됨\n            </span>\n          </label>',
  `<div className="flex flex-col gap-1.5 mb-2">
            <label className="text-sm font-semibold text-slate-200 flex items-center gap-1">
              <FileText className="w-4 h-4 text-slate-400" /> 고객 사연 / 촬영 현장 내용 (필수)
            </label>
            <div className="self-start">
              <span className="text-[10px] bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded flex items-center font-bold">
                <Sparkles className="w-3 h-3 mr-1" /> hemastudio.com 자동 연동됨
              </span>
            </div>
          </div>`
);

fs.writeFileSync('components/InputSection.tsx', content);
