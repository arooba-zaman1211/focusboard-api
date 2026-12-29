import app from "./app.js";

const PORT: number  = 3000;
//////////////////// Here we started the server to listen /////////////////
app.listen(PORT , () : void=>{
    console.log(`Server is running on Port ${PORT} `)
})