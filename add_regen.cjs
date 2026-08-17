const fs = require('fs');
let code = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

// I'll place the regenerate button in the Platform Tabs header area.
// The tabs area looks like this:
//       {/* Platform Tabs */}
//       <div className="flex flex-wrap gap-2 mb-4 border-b border-white/5 pb-4 relative z-10">
//         {(Object.keys(platformConfig)).map(platform => {
// ...
//         })}
//       </div>

const tabsEnd = code.indexOf('</div>', code.indexOf('</button>\n          );\n        })}\n      </div>'));
// Wait, regex might be safer.
const searchBlock = '        })}\n      </div>';
const replaceBlock = `        })}
        <div className="flex-1" />
        {currentData && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerateClick}
            disabled={status === AppStatus.GENERATING_CONTENT}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800/80 hover:bg-indigo-500/20 border border-slate-700/50 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-300 rounded-xl font-bold text-xs transition-colors"
          >
            <RefreshCw className={\`w-3.5 h-3.5 \${status === AppStatus.GENERATING_CONTENT ? 'animate-spin' : ''}\`} />
            다시 생성하기
          </motion.button>
        )}
      </div>`;

if (code.includes(searchBlock)) {
    code = code.replace(searchBlock, replaceBlock);
    fs.writeFileSync('components/ResultDisplay.tsx', code);
    console.log("Added regenerate button");
} else {
    console.log("Could not find tabs block");
}
