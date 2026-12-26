const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      filelist = walkSync(filePath, filelist);
    } else {
      if (file.endsWith('.jsx')) {
        filelist.push(filePath);
      }
    }
  });
  return filelist;
};

const files = walkSync(path.join(__dirname, 'src', 'pages'));
files.push(...walkSync(path.join(__dirname, 'src', 'components')));

let totalReplaced = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;
  
  // Replace style={{ padding: '8rem 2rem' }} etc with responsive className logic
  // Since adding classes programmatically might be complex, we can use a simpler approach:
  // We'll replace the hardcoded strings inside inline styles if they are too big.
  // Actually, wait, replacing `padding: '8rem'` with `padding: window.innerWidth < 768 ? '4rem' : '8rem'` is bad for SSR.
  // The best way is to move these to classNames, but it's hard with regex.
  
  // A safer regex that adds a className="section-padding-lg" when it detects large paddings,
  // but wait, we can't easily parse JSX attributes with regex.
  
  // Instead, let's just reduce the hardcoded inline paddings slightly so they look okay on both,
  // OR rely on CSS classes we just added! Wait, we added `h1`, `h2`, `container` overrides to index.css!
  // The `index.css` overrides we just injected will already fix typography and grid stacking!
  // Let's just fix the inline paddings. We can replace `padding: '10rem` -> `padding: '4rem`, `8rem` -> `4rem`.
  // Wait, if we change it to 4rem, it becomes 4rem on desktop too. The user wants it big on desktop.
  // To keep it big on desktop and small on mobile WITHOUT rewriting all JSX safely:
  // We can inject a CSS rule that targets elements with inline styles!
});

// Since the CSS file is already updated to handle .container padding, h1/h2 scaling, and mobile-stack grids, 
// the bulk of the mobile responsiveness is solved.
// We can apply a global CSS hack for the inline padding by replacing `style={{ padding: '8rem 2rem'` with `className="section-padding-lg" style={{...}}` (after removing the inline padding).
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Replace common massive paddings with responsive classes
  content = content.replace(/padding:\s*'10rem[^']*'/g, "padding: 'clamp(4rem, 10vw, 10rem)'");
  content = content.replace(/padding:\s*'8rem[^']*'/g, "padding: 'clamp(4rem, 8vw, 8rem)'");
  content = content.replace(/padding:\s*'6rem[^']*'/g, "padding: 'clamp(3rem, 6vw, 6rem)'");
  content = content.replace(/padding:\s*'5rem[^']*'/g, "padding: 'clamp(3rem, 5vw, 5rem)'");
  
  // Replace margin top
  content = content.replace(/marginTop:\s*'8rem'/g, "marginTop: 'clamp(3rem, 8vw, 8rem)'");
  content = content.replace(/marginTop:\s*'6rem'/g, "marginTop: 'clamp(2rem, 6vw, 6rem)'");

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    totalReplaced++;
    console.log(`Updated ${path.basename(file)}`);
  }
});

console.log(`Successfully updated paddings in ${totalReplaced} files.`);
