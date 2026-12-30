/**
 * fs: file system module of node.js
 * used for file operations
 * create,update,delete,read files and folders CURD operations in file
 * synchronous  : blocking operation 
 * asynchronous : non-blocking operation
*/ 

import fs from "fs";

//read file

// 1.synchronous method

//fs.readFileSync("file/path","file type encoding");
/** 
const students= fs.readFileSync("data/students.txt","utf-8");
console.log(students);

const studentList =fs.readFileSync("data/students.json","utf-8");
console.log("hello");
console.log(students);

const image =fs.readFileSync("data/download.jpg","base64");
console.log(image);
*/

// asynchronous method - non blocking

//fs.readFile("file path" ,"file type encoding",callback function);
/** 
fs.readFile("data/students.txt","utf-8",(error,data) => {
    if (error){
        console.log("error");
    }else{
        console.log(data);
    }
});

console.log("hello world");
*/


//write file : to create a file 

//fs.writeFileSync("data/products.txt","iphone ,ipad,mac,phone"); // synchronous method
/** 
fs.writeFile(
    "data/products.json",JSON.stringify({name :"iphone",category:"smartphone"}),
    () => {},
);  //asynchronous method
*/


//append file : to update the file data
//fs.appendFileSync("data/products.txt","welcome to my e-commerce website");
 
//remove file: to delete the file

//fs.rmSync("data/download.jpg");
//fs.rm("data/products.jpg");


// create folder

fs.mkdirSync("data/images");