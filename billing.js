import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import PDFDocument from "pdfkit";
import fs from 'fs'
import dotenv from "dotenv"
export async function bill(app){
    //const app = express()
    // app.use(bodyParser.urlencoded({extended:true}));
    // app.use(express.static("public"))
   
dotenv.config()

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
})

await db.connect()
    app.get("/bill", (req, res)=>{
        res.render("billing.ejs")
    })
    app.post("/bill", async (req, res)=>{
        const  phone = req.body['phone']
        console.log(phone)
        // const id = req.body['id']
        // const itemname = req.body['item']
        const result = await db.query("select * from booking where  phone=$1", [phone])
        const customer = result.rows[0];
        console.log(customer)
        const end = new Date()
        const billDate = Math.ceil((end - customer.bookingdate) / (1000 * 60 * 60 * 24))
        if(!customer){
            res.send("Not found")
        }
        else{
            
            const doc = new PDFDocument();
            const filename = `bill_${phone}.pdf`
            res.setHeader(
                "Content-Disposition",
                `attachment; filename="${filename}"`
            )
            res.setHeader(
                "Content-Type",
                "application/pdf"
            )
            doc.pipe(res)
            doc
            .fontSize(25)
            .text("KMG BILL", {
                align:"center"
            })
            doc.moveDown();
            doc.fontSize(16);
            doc.text(`Customer Name:${customer.customername}`)
            doc.text(`Id:${customer.bookingid}`)
            doc.text(`Bill Date:${billDate}`)
            doc.moveDown();
            doc
            .fontSize(18)
            .text("Thank You", {
                align:"center"
            })
            doc.end();
        }
    })
}

//console.log("Billing Date", billDate, "Name", start.customername, "Id", start.bookingid, "Advance", start.advancecamount)