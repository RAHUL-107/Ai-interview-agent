import express from "express"
import dotenv from "dotenv"
dotenv.config()


const app = express()





app.get("/",(req,res)=>{
  return res.json({message:"server started"})
});


app.listen(PORT, ()=>{
  console.log("Server running on port ${PORT}")
})