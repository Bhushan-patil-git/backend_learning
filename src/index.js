import dotenv from "dotenv"

import connectDB from "./db/index.js";

dotenv.config({
    path: './.env'
})




await connectDB();

const { app } = await import("./app.js");
const port = process.env.PORT || 8000;

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});








// (async()=>{
//     try{
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error", (error)=>{
//             console.log("error: ",error);
//             throw error
//         })

//         app.listen(process.env.PORT,()=>{
//             console.log(`app i listening on port ${process.env.PORT}`);
//         })
//     }
//     catch(error){
//         console.error("ERROR: ",error);
//         throw error
//     }
// })