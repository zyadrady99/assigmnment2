import fs from 'node:fs';

function copyFile(path, path2) {
    const readStream = fs.createReadStream(path);
    const writeStream = fs.createWriteStream(path2);

    readStream.on('data', (chunk) => {
        writeStream.write(chunk);
    });

    readStream.on('end', () => {
        writeStream.end();
        console.log('File copied using streams');
    });
}

copyFile('./1794855787173-c163916a58697b64.pdf', './dest.txt');