import path from 'node:path';

function resolvePath(file) {
    return path.resolve(file);
}

console.log(resolvePath('./index.js'));