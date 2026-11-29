import fs from 'node:fs';

function deleteFile(file) {
    fs.unlink(file, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log('The file is deleted');
        }
    });
}

deleteFile('./notes.txt');