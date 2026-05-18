import bodyParser from "body-parser";
import express from "express"
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
const  __dirname = dirname(fileURLToPath(import.meta.url))
import pg from "pg"
import bcrypt from "bcrypt"
import { randomInt } from "node:crypto";
import session from "express-session";
import passport from "passport";
import { Strategy } from "passport-local";
import dotenv from "dotenv"
export async function login(app){
//const app = express()
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"))
app.use(session({
    secret:"Nothing",
    resave:false,
    saveUninitialized:true,
}))
app.use(passport.initialize());
app.use(passport.session());

dotenv.config()

const db = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false
    }
})

await db.connect()
const saltRounds = 10;

db.query("select * from users", (err, res)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(res.rows)
    }
})

app.get("/", (req, res)=>{
    console.log(__dirname + "\public\index.ejs")
    res.render( __dirname + "/views/home.ejs")
})
app.get("/register", (req, res)=>{
        res.render(__dirname + "/views/register.ejs")

})
app.get("/register", (req, res)=>{
        res.render(__dirname + "/views/register.ejs")

})
app.post("/register", async (req, res)=>{
    let user = req.body['username'];
    let pass = req.body['password'];
    let role = req.body['role']
    let uniqueId = randomInt(1000)
    await bcrypt.genSalt(saltRounds, (err, hash)=>{
        bcrypt.hash(pass, hash, (err, hash)=>{
            const query = "INSERT INTO users (name, password, role, unique_id) VALUES ($1, $2, $3, $4)"
            db.query(query, [user, hash, role, uniqueId], (err, result)=>{
                if (err){
                    console.log(err)
                }
                else{
                    console.log("registered")
                    console.log("Your Unique Id", uniqueId)
                    res.redirect("/login")
                }
            })
            
        })
    })
    
}   
)
app.get("/login", (req, res)=>{
        res.render(__dirname + "/views/login.ejs")

})


 app.post("/login", async (req, res)=>{
         const username = req.body['username']
         const password = req.body['password']
         const role = req.body['role']
         const Id = req.body['Id']
         try{
             const result = await db.query("select * from users where unique_id=$1", [Id])
             result.rows.forEach(async e => {
                 console.log(e.password)
                 if(result.rows.length>0){
                     const user = result.rows[0];
                     const pass = user.password
                     console.log(bcrypt.compareSync(password, pass)) 
                     if(bcrypt.compareSync(password, pass) && user.role === "Admin"){
                        const customersdata = await db.query("select * from customer")
                        const customerCount = customersdata.rowCount
                        const book = await db.query("select * from booking")
                        const bookCount = book.rowCount
                        
                         res.render(__dirname + "/views/dashboard.ejs", {totalCustomers:customerCount, totalBookings:bookCount, alerts:0})
                     }
                     else if(bcrypt.compareSync(password, pass) && role === user.role){
                         console.log("welcome employees!")
                     }
                     else{
                         console.log("u are not a admin")
                     }               
             }
             });
 }
 catch(err){
     console.log(err)
}})

}