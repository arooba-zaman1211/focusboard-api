import app from "./app.js";
import 'dotenv/config';

const PORT:number = Number(process.env.PORT || 3000);
//////////////////// Here we started the server to listen /////////////////
app.listen(PORT , () : void=>{
    console.log(`Server is running on Port ${PORT} `)
})