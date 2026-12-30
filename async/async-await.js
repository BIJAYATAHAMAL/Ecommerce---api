/**
 * important concept
 * await : to wait until the function task is completed
 * 
 */

import fs from "node:fs/promises";


async function fetchData(){
    try{
        const users=await fs.readFile("data/users.txt","utf-8");
        const posts=await fs.readFile("data/posts.txt","utf-8");
        
        console.log(users);
        console.log(posts);

    }catch(error){
        console.log(error);

    }finally{
        console.log("finally async await completed");
    }
}

fetchData();