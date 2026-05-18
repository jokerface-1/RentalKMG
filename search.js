import bodyParser from "body-parser";
import e from "express";
import express from "express"
import { log } from "node:console";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"


const app = express();
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"))

const db = new pg.Client({
    user:"postgres",
    host:"localhost",
    database:"RentalManagement",
    password:"jokerface",
    port:5432,
});
db.connect();

app.post("/search", (req, res)=>{
    const name = req.body['name']
    const phone = req.body['phone']
    db.query("select * from customer where phone=$1" ,[phone], (err, res)=>{
        if(err){
            console,log(err)
        }
        else{
            console.log(res.rows)
        }
    })
})
app.listen(3000, ()=>{
    console.log("Server running")
})
