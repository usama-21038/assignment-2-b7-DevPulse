import { Pool } from "pg";
import config from "../config";


export const pool=new Pool({
    connectionString:config.connectionString,
});

pool.on('error',(err)=>{
    console.error("Unexpected error on idle PostgreSQL client",err);
})

//create user table if not exists
export const initDB=async()=>{
    try{
        await pool.query(`
           CREATE TABLE IF NOT EXISTS users(
           id SERIAL PRIMARY KEY,
           name VARCHAR(20),
           email VARCHAR(20) UNIQUE NOT NULL,
           password TEXT NOT NULL,
           role VARCHAR(20) DEFAULT 'contributor',
           created_at TIMESTAMPTZ DEFAULT NOW(),
           updated_at TIMESTAMPTZ DEFAULT NOW()
           ) 
            `)
    }catch(error){
        console.error("Error creating users table",error);
        
    }
}