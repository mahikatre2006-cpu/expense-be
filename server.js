require("dotenv").config();

let express = require("express");

let expenseRouter = require("./Routes/expenseRouter");
let cors = require("cors");
let app = express();
app.use(express.json());
app.use(cors());
app.use("/",expenseRouter)
app.listen(3000,()=>{
    console.log("i m listening ON PorT 3000");
})
