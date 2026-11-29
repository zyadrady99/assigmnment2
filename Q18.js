import fs from 'node:fs';

function readFileChunks(file) {
    const stream = fs.createReadStream(file);

    stream.on('data', (chunk) => {
        console.log(chunk);
    });
}

readFileChunks('./1794855787173-c163916a58697b64.pdf');