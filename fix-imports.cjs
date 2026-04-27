const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const map = {
  // Old path substrings to new absolute paths
  '/components/common': '@/shared/components/common',
  '/components/table': '@/shared/components/table',
  '/components/layout': '@/layouts',
  '/theme': '@/core/theme',
  '/store': '@/core/store',
  '/types': '@/shared/types',
  '/utils': '@/shared/utils',
  '/api/axios.config': '@/core/api/axios.config',
  '/api/auth.api': '@/features/auth/api/auth.api',
  '/api/receipts.api': '@/features/receipts/api/receipts.api',
  '/api/masters.api': '@/features/masters/api/masters.api',
  '/api/users': '@/features/users/api/users',
  '/components/UserForm': '@/features/users/components/UserForm',
  '/pages/receipts/ReceiptTable': '@/features/receipts/components/ReceiptTable',
  '/pages/receipts/ReceiptTableRow': '@/features/receipts/components/ReceiptTableRow'
};

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir(srcDir, function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // We replace import statements
    content = content.replace(/from\s+['"]([^'"]+)['"]/g, (match, importPath) => {
      if (importPath.startsWith('.')) {
        // Resolve absolute path from src
        let absoluteImport = path.resolve(path.dirname(filePath), importPath);
        let relativeToSrc = absoluteImport.substring(srcDir.length).replace(/\\/g, '/');
        
        // Find if relativeToSrc matches any map
        for (const [oldPath, newPath] of Object.entries(map)) {
          if (relativeToSrc.startsWith(oldPath)) {
            // Replace the oldPath part with newPath
            let finalPath = newPath + relativeToSrc.substring(oldPath.length);
            return `from '${finalPath}'`;
          }
        }
        
        // If no direct map matches but we want to change everything to @/
        // Only do this if it's not a sibling import in the new structure that we want to keep relative
        // Actually, let's just make everything @/
        let finalPath = '@' + relativeToSrc;
        return `from '${finalPath}'`;
      }
      return match;
    });

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});
