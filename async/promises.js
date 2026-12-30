/**
 * promise is a javascript object used for async operation
 * three state : pending,fulfilled(reserved),reject
 * .then : success case return
 * .catch: failure case return 
 * .finally : like default case return even if error comes
 */

import fs from "node:fs/promises";


// promise chaining

fs.readFile("data/users.txt","utf-8").then((users)=>{
    console.log(users);
    return fs.readFile("data/students.txt","utf-8")

 })
 .then((students)=>{
    console.log(students);
 })
 .catch((error)=>{
    console.log("This is error");
    console.log(error);
 })
 .finally(()=>{
    console.log("promise completed");

 });


// if we want both the data same we need to use nesting



