import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { randomInt } from "node:crypto";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import dotenv from "dotenv"

export async function customer(app) {
dotenv.config()

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
})

await db.connect()
app.get("/customers", async (req, res)=>{
    const query = await db.query("select * from customer")
    const data = query.rows
    console.log(data)
    res.render("customer.ejs", {customers:query.rows})
}
)
app.post("/customer", async (req, res)=>{
    const name = req.body['customername']
    const phone = req.body['phone']
    const address = req.body['address']
    const location = req.body['site']
    await db.query("INSERT INTO customer(name, phone, address, location) values($1, $2, $3, $4)", [name, phone, address, location], (err, resp)=>{
         if(err){
             console.log(err.message)
         }
         res.redirect("/customer")
     })
    console.log(name)
})
}


