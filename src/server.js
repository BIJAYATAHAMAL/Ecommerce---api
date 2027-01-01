import express from "express";   // importing  express package

import fs from "node:fs";

import config from "./config/config.js";

const app = express();  // initializing app/server of express js


app.get("/",(req,res)=>{
    res.send(
        {
            status :"ok",
            version :config.version,
        }
    );

}); //fetching from  browser


app.get ("/contact",(req,res)=>{
    res.send("<h1>contact page</h1>");
});

app.post("/products",(req,res)=>
{
    res.send("<h1>create products </h1>");
});

app.put("/products",(req,res)=>
{
    res.send("<h1> products  updating and created </h1>");
});


app.get("/products",(req,res) =>  {
    const products =fs.readFileSync("src/data/products.json","utf-8");
    res.json(JSON.parse(products));
});  

app.get("/about",(req,res) =>  {
    res.json({about:"welcome to about page"});
}); 

app.get("/products/:id",(req,res)=>{
    const productsRaw =fs.readFileSync("src/data/products.json","utf-8"); // reading the file product
    const products =JSON.parse(productsRaw);  // converts from object to json format
    const productById= products.find((product) => product.id == req.params.id);
    if (!productById){
        res.send("not found");
    }
    res.json(productById);
});

app.listen(config.port,  ()  => {
    console.log("server is running........");
}); // making server listen

