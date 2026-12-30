
//import command using common js
// const {square}= require("./utils.js");
// using  module command    
import sum,{square} from "./utils.js";
import {format} from "date-fns";


// read file

import fs from "fs";
fs.readFile("./note.text","utf-8",(error,data) => {
    if (error){
        return console.log(error);
    }else{
        return console.log(data);
    }
});

console.log(square(6));
console.log(sum(9,7));
console.log(format("2027/01/01","MMMM dd,yyyy"));
