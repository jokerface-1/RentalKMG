import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"

export function alert(app) {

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
app.get("/alert", async (req, res)=>{
    async function checkDate(date){
        const today  = new Date();
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate()+1)
        const format  = tomorrow.toDateString()
        console.log(format)
        const except = tomorrow
        const query = await db.query("select * from booking where exceptedreterun=$1", [except])
        res.render("alert.ejs", {alerts:query.rows})
    
}
checkDate()
})
}
    
