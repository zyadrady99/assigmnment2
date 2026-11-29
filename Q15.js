import fs from 'node:fs';

function writeFile(file, content) {
    fs.writeFile(file, content, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log('File written successfully');
        }
    });
}

writeFile('Q15Test.txt', 'My name is zyad');