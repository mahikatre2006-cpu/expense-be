require("dotenv").config();

let express = require("express");

let expenseRouter = require("./Routes/expenseRouter");
let cors = require("cors");
let app = express();
app.use(express.json());
app.use(cors());
app.use("/",expenseRouter)
const PORT = process.env.PORT ||3000;
app.listen(PORT,()=>{
    console.log(`i m listening ON PorT ${PORT}`);
})
