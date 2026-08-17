const fs = require('fs');
let content = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

// The messed up lines are:
//           </details>
//         </motion.div>
//         </motion.div>
//       )}
content = content.replace(
  '<details className="group', 
  '<details className="group'
); // Just checking where it is

content = content.replace(
  '<div className="bg-[#0B0F19] px-4 py-3 border border-slate-700/50 text-slate-300 shadow-inner rounded-lg whitespace-pre-wrap text-sm leading-relaxed max-h-40 overflow-y-auto">\n                  {params.draft || \'-\'}\n                </div>\n              </div>\n            </div>\n          </details>\n        </motion.div>\n        </motion.div>\n      )}',
  '<div className="bg-[#0B0F19] px-4 py-3 border border-slate-700/50 text-slate-300 shadow-inner rounded-lg whitespace-pre-wrap text-sm leading-relaxed max-h-40 overflow-y-auto">\n                  {params.draft || \'-\'}\n                </div>\n              </div>\n            </div>\n          </details>\n        </div>\n      )}'
);

// We need to add the closing tags to the very end of the file.
// The end of the file looks like:
//           {/* Hashtags */}
// ...
//         </motion.div>
//       )}
//     </div>
//   );
// };

content = content.replace(
  '</div>\n      )}\n    </div>\n  );\n};',
  '</motion.div>\n        </motion.div>\n      )}\n    </div>\n  );\n};'
);

fs.writeFileSync('components/ResultDisplay.tsx', content);

