import fs from 'node:fs';

function readFile(file) {
    const data = fs.readFileSync(file, 'utf8');

    console.log(data);
}

readFile('Q13.js');