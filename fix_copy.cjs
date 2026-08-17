const fs = require('fs');
let code = fs.readFileSync('components/ResultDisplay.tsx', 'utf8');

const search = `  const handleCopyHtml = async (field: string) => {
    const contentEl = document.getElementById('markdown-content');
    if (!contentEl) return;
    try {
      const html = contentEl.innerHTML;`;

const replace = `  const handleCopyHtml = async (field: string) => {
    const contentEl = document.getElementById('markdown-content');
    if (!contentEl) return;
    try {
      // Create a clone to manipulate styles without affecting the UI
      const clone = contentEl.cloneNode(true) as HTMLElement;
      
      // Remove all explicit light colors for pasting into white-background editors (like Naver Blog)
      const allEls = clone.querySelectorAll('*');
      allEls.forEach((el) => {
        if (el instanceof HTMLElement) {
          if (el.style.color) {
            el.style.color = '#222'; // Force dark text for readability in blog editors
          }
          if (el.style.borderColor) {
            el.style.borderColor = '#e2e8f0'; // Lighter borders for white background
          }
          if (el.style.backgroundColor && el.style.backgroundColor.includes('rgba')) {
            // Keep subtle backgrounds but make them lighter if needed, or leave them
          }
        }
      });
      
      const html = clone.innerHTML;`;

if (code.includes(search)) {
    code = code.replace(search, replace);
    fs.writeFileSync('components/ResultDisplay.tsx', code);
    console.log("handleCopyHtml updated successfully.");
} else {
    console.log("Could not find the target string.");
}
