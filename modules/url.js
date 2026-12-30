const codeitUrl =
"https://codeit.com.np/web-development/mern-stack-with-agentic-ai-engineering";


const urlObject = new URL (codeitUrl);
console.log(urlObject); // url information

console.log(urlObject.host);
console.log(urlObject.pathname);


const params = new URLSearchParams(urlObject.search);
params.set("duration","3 months");
console.log(params);