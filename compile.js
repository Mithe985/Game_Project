const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Path to emcc
const emccPath = path.join(__dirname, 'emsdk', 'upstream', 'emscripten', 'emcc.bat');

// Check if emcc exists
if (!fs.existsSync(emccPath)) {
    console.error('Error: emcc not found at', emccPath);
    console.error('Please run: cd emsdk && .\\emsdk.bat activate latest');
    process.exit(1);
}

// Compilation command
const cmd = `"${emccPath}" src/game.cpp -o public/game.js -s WASM=1 -s EXPORTED_RUNTIME_METHODS=[ccall,cwrap] -s ALLOW_MEMORY_GROWTH=1 -s MODULARIZE=1 -s EXPORT_NAME=createGameModule -O3 --bind`;

console.log('Compiling C++ to WebAssembly...');
console.log('Command:', cmd);

try {
    execSync(cmd, { stdio: 'inherit', shell: true });
    console.log('\n✅ Compilation successful!');
    console.log('Generated files:');
    console.log('  - public/game.js');
    console.log('  - public/game.wasm');
} catch (error) {
    console.error('\n❌ Compilation failed!');
    process.exit(1);
}
