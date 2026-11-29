import path from 'node:path'
function buildPath(obj){
    return path.format(obj);
}

console.log(buildPath({
    dir:'./folder',
    name:'app',
    ext:'.js'
}))