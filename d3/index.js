const fs = require('fs')

// fs.readFile('a.txt','utf-8', function(err,data) {
//     if(err) {
//         console.log(err);
//     }
//     else {
//         console.log(data);
//     }
// })

// console.log(data);


function fsReadFilePromise(fileName, encoding) {
    return new Promise(function(resolve,reject) {
        fs.readFile(fileName,encoding, function(err,data) {
            if(err) {
                reject(err);
            }
            else {
                resolve(data);
            }
        })
    })
}


fsReadFilePromise('a.txt','utf-8')
    .then(function(data) {
        console.log(data);
    })
    .catch(function(err) {
        console.log(err);
    })