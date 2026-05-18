import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { randomInt } from "node:crypto";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import dotenv from "dotenv"

export async function booking(app){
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
app.get("/booking", (req, res)=>{
    res.render("booking.ejs")
})
app.post("/booking",async (req, res)=>{
    const customerName = req.body['name']
    console.log(req.body)
    const bookingdate = new Date()
    const expectedReturn = req.body['return']
    const advanceAmount = req.body['advance']
    const transportRequired = req.body['transport']
    const loadingCharges = req.body['loading']
    const status = req.body['status']
    const bookingId = randomInt(1, 1000)
    const phone = req.body['phone']
    await db.query("INSERT INTO booking(customerName, bookingdate, expectedreturn, advanceamount, transportrequired, loadingcharges, status, bookingid, phone) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)", [customerName, bookingdate, expectedReturn, advanceAmount, transportRequired, loadingCharges, status, bookingId, phone], (err, respo)=>{
        if(err){
            console.log(err)
        }
        else{
            console.log("registered Your Id", bookingId)

        }
    })
    res.send("DOne")
})

app.post("/bookItems", async (req, res)=>{
    const itemName = req.body['Item']
    const itemQuantity = req.body['quantity']
    const Returned = req.body['returned']
    const size = req.body['size']
    await db.query("INSERT INTO items(itemname, itemsize, itemquantity, returnedquantity) VALUES($1, $2, $3, $4)", [itemName, size, itemQuantity, Returned], (err, respo)=>{
        if(err){
            console.log(err)
        }
        else{
            console.log("registered")
        }
    })
})



}
