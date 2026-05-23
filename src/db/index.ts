import { Pool } from "pg";
import config from "../config";


export const pool=new Pool({
    connectionString:config.connectionString,
});

pool.on('error',(err)=>{
    console.error("Unexpected error on idle PostgreSQL client",err);
})