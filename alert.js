import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import dotenv from "dotenv"
export async function alert(app) {

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"))


dotenv.config()

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
})

await db.connect()
app.get("/alert", async (req, res)=>{
    async function checkDate(date){
        const today  = new Date();
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate()+1)
        const format  = tomorrow.toDateString()
        console.log(format)
        const except = tomorrow
        const query = await db.query("select * from booking where expectedreturn=$1", [except])
        res.render("alert.ejs", {alerts:query.rows})
    
}
checkDate()
})
}
    
