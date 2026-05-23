import type { Application } from "express";
import express from "express";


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


export default app;
