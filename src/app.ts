import express from "express";
import dotenv from "dotenv"
import  cors from 'cors';
import { uploadRouter } from "./routes/upload";



dotenv.config();

const app = express();
app.use(cors())
app.use(express.json({limit:"10mb"}));


app.use((req,res,next)=>{
  next()
})


 app.use('/file',uploadRouter);






app.listen(process.env.PORT,()=>{
    console.log(`server is running at port ${process.env.PORT}`)
})
