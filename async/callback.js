/**
 * callback: function passed as an argument
 * 
 * higher order function that accepts functions as a parameter
 */

/** 
function test(){

}

test (function(){}); */

import fs from "fs";


// callback hell

fs.readFile("data/users.txt","utf-8",(error,users) => {
    if (error){
        console.log("error");
    }else{
        // success
        console.log(users);
        fs.readFile("data/posts.txt","utf-8",(error,posts) => {
            if (error){
                console.log("error");
            }else{ 
                console.log(posts);
            }
        });

    }
});




