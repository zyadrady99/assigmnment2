import path from 'node:path';

function joinTwoPath(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinTwoPath('/folder1', 'folder2/file.txt'));