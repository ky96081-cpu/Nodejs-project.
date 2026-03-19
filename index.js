import express from "express";
import { connectDB } from "./Database/db.js";
import userrouter from "./routes/userroutes.js";

import taskrouter from "./routes/taskroutes.js";
import 'dotenv/config'


const app = express()
const port = 4000


// middleware
app.use(express.json())
app.use("/",userrouter)
app.use("/",taskrouter)



// db connection
connectDB()


// api endpoints



app.get("/",(req,res) => res.send("hello world"))



app.listen(port,() => {
  console.log(`server running on ${port}`);
  }
)