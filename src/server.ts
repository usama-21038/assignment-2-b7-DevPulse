import app from "./app";
import config from "./config";


const main=()=>{

    app.listen(config.port,()=>{
        console.log(`Server is running on port http://localhost:${config.port}`);
    })
}

main();