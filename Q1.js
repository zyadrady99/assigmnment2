import path from 'node:path'


function currentPath(file){
    const dir = path.dirname(file);
    console.log({file: file,Dir:dir})
}

currentPath('/home/Zyad/Q1.js')

