import dns from 'dns'
dns.setServers(['8.8.8.8','1.1.1.1'])
import dotenv from "dotenv"
import connectDB from './config/db.js'
import express from "express"

dotenv.config();
// dotenv ek pkg hy , or config uska ek function hy , isi k throuh hum env k variable use kr skty hyn

const app = express()

connectDB()

app.listen(process.env.PORT , () => {
    console.log(`Server is running at ${process.env.PORT}`);
})

