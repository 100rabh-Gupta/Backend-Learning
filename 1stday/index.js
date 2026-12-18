console.log("hello Saurabh");
const fs= require('fs');
// tpo create a file 
// fs.writeFile(file, data[, options], callback)

// fs.writeFile("hey.txt","hey kaisa h",function(err){
//     if(err)console.log.error(err);
//     else console.log("done");
// })


// to add something 
// fs.appendFile(path, data[, options], callback)

// fs.appendFile("hey.txt","\nMai thik hu bhai.\n  Tu sunna ",function(err){
//     if(err)console.error(err);
//     else console .log ("done");
// })

// to rename 
// fs.rename(oldPath, newPath, callback)
// fs.rename("hey.txt","heloo.txt",function(err){
//     if(err)console.error(err);
//     else console.log("ho gaya");

// })


// to create a copy of  a file   
// fs.copyFile(src, dest[, mode], callback)
// fs.copyFile("heloo.txt","./copy/copy.txt",function(err){
//     if(err)console.error(err);
//     else console.log("done");
// })
 
// to delete a file  use unlike
// fs.unlink("heloo.txt",function(err){
//     if(err) console.error(err);
//     else console.log("done");

// })


// fs.rmdir(path[,options],callback)--->remove folder  if inly empty

// recursive :true for delete folder even if it is not empty
// fs.rm("./l",{recursive: true},function(err){
// if(err) console.error(err);
//    else console.log("done");
// })


// learn 
// create folder
// read folder 
// read file



