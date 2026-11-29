import path from 'node:path'

function Filename(file){
    return path.basename(file)
}

console.log(Filename('/user/files/assigment.pdf'))