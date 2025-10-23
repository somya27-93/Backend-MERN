import express from "express"
import dotenv from "dotenv"
import connectdb from "./db/database.js";
import userRoute from "./routes/user.js";
import todoroute from "./routes/todo.js"
import cookieParser from "cookie-parser";
import cors from "cors";

const app=express()
dotenv.config();
connectdb()
//parse incoming JSON requests
app.use(express.json());

//  If you’re sending form data (like from Postman form-data), also add this:
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",  // your React app URL (Vite default)
  credentials: true,
}));

app.use("/api/user",userRoute);//middleware
//localhost:8000/api/user/
app.use("/api/todo",todoroute);
const port=process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`server calling at ${port}`)
})