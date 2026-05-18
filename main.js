import { alert } from "./alert.js";
import bodyParser from "body-parser";
import express from "express"
import { log } from "node:console";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import { booking } from "./booking.js";
import { login } from "./index.js";
import { bill } from "./billing.js";
import {customer} from "./customer.js"
import {dotenv} from "dotenv"
dotenv.config()

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
})

const app = express();
app.use(express.static("public"))
alert(app)
booking(app)
login(app)
bill(app)
customer(app)
app.listen(process.env.PORT || 3000, ()=>{
    console.log("running")
})
