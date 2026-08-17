const fs = require('fs');

let content = fs.readFileSync('components/InputSection.tsx', 'utf8');

// I will just find the start of the final container which wraps the button.
const searchStr = '<div className="p-6 border-t border-white/5 bg-slate-900/50 backdrop-blur-md relative z-10">';
const idx = content.lastIndexOf(searchStr);

if (idx !== -1) {
    // Everything from idx to the end, EXCEPT the closing tags of the main container.
    // Let's just crop at idx, and add back the closing tags.
    content = content.substring(0, idx) + '    </div>\n  );\n};\n';
    fs.writeFileSync('components/InputSection.tsx', content);
}
