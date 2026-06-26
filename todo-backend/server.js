const express = require("express");

const cors = require("cors");





const app = express();







// MIDDLEWARE


app.use(cors());


app.use(express.json());







// ROUTES


const authRoutes = require("./routes/authRoutes");


const taskRoutes = require("./routes/taskRoutes");









// AUTH API


app.use(

"/api/auth",

authRoutes

);








// TASK API


app.use(

"/api/tasks",

taskRoutes

);









// TEST


app.get("/",(req,res)=>{


res.send("Todo Backend Running 🚀");


});









// SERVER START


const PORT = 5000;



app.listen(PORT,()=>{


console.log(

`Server running on port ${PORT}`

);



});