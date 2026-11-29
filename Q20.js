import fs from 'node:fs';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream';

function compressFile(source, dest) {
    pipeline(
        fs.createReadStream(source),
        zlib.createGzip(),
        fs.createWriteStream(dest),
        (err) => {
            if (err) {
                console.log(err);
            } else {
                console.log('File compressed successfully');
            }
        }
    );
}

compressFile('./1794855787173-c163916a58697b64.pdf', './data.txt.gz');