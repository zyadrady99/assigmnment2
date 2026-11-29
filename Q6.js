import path from 'node:path';

function checkPath(file) {
    return path.isAbsolute(file);
}

console.log(checkPath('/home/user/file.txt'));