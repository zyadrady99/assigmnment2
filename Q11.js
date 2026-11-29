import fs from 'node:fs';

function createFolder(folder) {
    fs.mkdirSync(folder);
    console.log('Success');
}

createFolder('./myFolder');