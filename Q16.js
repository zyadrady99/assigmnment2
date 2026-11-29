import fs from 'node:fs';

function checkDirectory(dir) {
    return fs.existsSync(dir);
}

console.log(checkDirectory('./myFolder'));