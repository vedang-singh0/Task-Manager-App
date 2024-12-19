import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connect from "./db/connect.js";
dotenv.config();
const PORT=process.env.PORT||8000;

const app= express();
//middleware
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true,
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


const server= async() =>{
    try{
        await connect();
        app.listen(PORT,() =>{
            console.log(`server is running on port ${PORT}`);
        });

    }
    catch(error)
    {
        console.log("failed to strt server....",error.message)
        process.exit(1)
    }

};
server()
