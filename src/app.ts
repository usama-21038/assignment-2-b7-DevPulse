import type { Application } from "express";
import express from "express";
import { userRoute } from "./modules/user/user.router";


const app:Application=express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Backend is working fine",
        author:"DevPulse Team",
    })
});

app.use("/api/users",userRoute);

export default app;
