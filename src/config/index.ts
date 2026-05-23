import dotenv from 'dotenv';

dotenv.config();
const config ={
    connectionString:(process.env.CONNECTIONSTRING || process.env.DATABASE_URL) as string|undefined,
    port:process.env.PORT?Number(process.env.PORT):3000,
    secret:process.env.JWT_SECRET

}

export default config;