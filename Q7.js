import path from 'node:path';

function joinPaths(...paths) {
    return path.join(...paths);
}

console.log(joinPaths('src', 'components', 'App.js'));