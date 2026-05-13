const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf8');

const tags = content.match(/<[a-zA-Z0-9.]+[^>]*>|<\/[a-zA-Z0-9.]+>/g);
let stack = [];

const lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  // Match tags but ignore comments and self-closing tags
  const lineTags = line.match(/<[a-zA-Z0-9.]+[^>]*>|<\/[a-zA-Z0-9.]+>/g);
  if (lineTags) {
    for (const tag of lineTags) {
      if (tag.startsWith('<!--')) continue; // Ignore comments
      
      if (tag.startsWith('</')) {
        const match = tag.match(/<\/([a-zA-Z0-9.]+)/);
        if (!match) continue;
        const tagName = match[1];
        if (stack.length === 0) {
          console.log(`Error at line ${i + 1}: Unexpected closing tag ${tag}`);
        } else {
          const lastTag = stack.pop();
          if (lastTag.name !== tagName) {
            console.log(`Error at line ${i + 1}: Mismatched closing tag ${tag}. Expected </${lastTag.name}> (opened at line ${lastTag.line})`);
            // Put it back to try to recover
            stack.push(lastTag);
          }
        }
      } else if (tag.endsWith('/>')) {
        // Self-closing, ignore
      } else {
        const match = tag.match(/<([a-zA-Z0-9.]+)/);
        if (match) {
          const tagName = match[1];
          // Filter out some common self-closing ones that might not have />
          if (['img', 'br', 'hr', 'input', 'meta', 'link'].includes(tagName.toLowerCase())) continue;
          stack.push({ name: tagName, line: i + 1 });
        }
      }
    }
  }
}

if (stack.length > 0) {
  console.log('Unclosed tags at the end:');
  stack.forEach(t => console.log(`  <${t.name}> opened at line ${t.line}`));
}
