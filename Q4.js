import path from 'node:path';

function getFileExtension(file) {
        return path.extname(file);
}

console.log(getFileExtension('/user/files/assigment.pdf'));