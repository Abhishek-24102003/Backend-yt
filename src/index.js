import app from "./app.js";
import { connectDB } from "./db/db.js";
import dotenv from "dotenv";
dotenv.config({ path: "./env" });


connectDB().then(
    () => {
        app.get("/", (req, res) => {
            res.send("hi")
        })
        app.listen(process.env.PORT || 3002, () => {
            console.log("Server started at port:", process.env.PORT||3002);
            
        })
    }
).catch((error)=>{console.log("mongodb error",error);
})