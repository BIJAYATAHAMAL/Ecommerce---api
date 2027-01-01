//for api development
//http:create server
// request and response,error response

import http from "http";
import fs from "node:fs";

// create server parameter request and response 

const server = http.createServer((request,response)=>{
    console.log(request.url);
    console.log(request.method); //method used by the server

    switch(request.url){
        case "/about":
            response.writeHead(200,{"content-type":"text/html"}); 
            return response.end("<h1>about page</h1>"); 
        case "/contact":
            response.writeHead(200,{"content-type":"text/html"}); 
            return response.end("<h1>contact page</h1>"); 
        case "/products":
             response.writeHead(200,{"content-type":"application/json"});
             const products =fs.readFileSync("data/products.json","utf-8");
             return response.end(products); 
            
        case "/":
            response.writeHead(200,{"content-type":"text/html"}); 
            return response.end("<h1>home page</h1>");     
        default:
            response.writeHead(404,{"content-type":"text/html"}); 
            return response.end("<h1>page not found</h1>");     
    }


    //json data
    /** 
    response.writeHead(200,{"content-type":"application/json"});
    response.end(JSON.stringify({status:"OK"})); */

   // response.writeHead(400,{"content-type":"text/html"}); 
   // response.end("<h1>hello</h1>"); //give response with some data
});

// running state 
server.listen(5000,"Localhost",()=>{
    console.log("server is running..");
}); //port,hostname,callback function




