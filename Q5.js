import path from 'node:path';

function FileName(file) {
    const result = path.parse(file);

    return {
        Name: result.name,
        Ext: result.ext
    };
}

console.log(FileName('/home/app/main.js'));