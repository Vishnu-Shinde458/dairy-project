  const express = require("express");
   const cors = require("cors");
   const milkRoutes = require("./routes/milkRoutes");

   require("dotenv").config();

   const app = express();
   const db = require("./config/db");

   app.use(cors());
   app.use(express.json());
   app.use("/api/milk", milkRoutes);

   app.get("/",(req, res)=>{
 res.send("Server Running")
   });

   app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
    
   });