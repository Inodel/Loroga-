const fs = require('fs');
const path = require('path');

const rootPath = path.join(__dirname);
const navScript = '<script src="/js/navigation.js" defer></script>';

// Find all index.html files recursively
function findHtmlFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            findHtmlFiles(filePath, fileList);
        } else if (file.toLowerCase() === 'index.html') {
            fileList.push(filePath);
        }
    });
    
    return fileList;
}

const htmlFiles = findHtmlFiles(rootPath);

console.log(`Found ${htmlFiles.length} index.html files\n`);

htmlFiles.forEach(filePath => {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let updated = false;
        
        // Try to inject before </head>
        if (content.includes('</head>')) {
            content = content.replace('</head>', `${navScript}\n</head>`);
            updated = true;
            console.log(`✓ ${filePath} - Injected before </head>`);
        }
        // Try to inject before </body>
        else if (content.includes('</body>')) {
            content = content.replace('</body>', `${navScript}\n</body>`);
            updated = true;
            console.log(`✓ ${filePath} - Injected before </body>`);
        }
        // Append at end
        else {
            content = content + '\n' + navScript;
            updated = true;
            console.log(`✓ ${filePath} - Appended at end`);
        }
        
        if (updated) {
            fs.writeFileSync(filePath, content, 'utf8');
        }
    } catch (err) {
        console.error(`✗ ${filePath} - Error: ${err.message}`);
    }
});

console.log('\n✅ Navigation script injection complete!');
console.log(`Total files updated: ${htmlFiles.length}`);
