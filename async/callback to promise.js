import fs from "node:fs";
import fs from "node:fs/promises";




// new promise.all[]
// to add many promise in one 

async function fetchData(){
    try{
        const data=await new Promise((resolve,reject)=>{
         fs.readFile("data/posts.txt","utf-8",(error,posts)=>{
            if(error){
                reject(error);
            }else{
                resolve(posts);
            }
         });
        });
        console.log(data);
    }
    catch(error){
        console.log(error);



    }
}


fetchData();