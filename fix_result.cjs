const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

// The error says:
// 149|              </div>
// 150|            </details>
// 151|          </motion.div>
// 152|          </motion.div>

// Ah, the first block is:
//       {/* Raw Data Review Accordion */}
//       {(status === AppStatus.SUCCESS || Object.keys(data).length > 0) && (
//         <div className="mb-2">

// And then I added </motion.div> down below somewhere.
// Let's just grab the whole file, remove the bad closing tags.
// Actually, it's easier to just `git checkout` if it was tracked, but it isn't.
// Let's manually replace the bottom structure.

content = content.replace(/<\/motion\.div>\n\s*<\/motion\.div>\n\s*\}\)/g, '</div>\n      )}');

// Also the empty state has a syntax error? No, it's the unterminated regular expression.
// Let's find out what the file actually looks like around line 150.
fs.writeFileSync('test.txt', content);
