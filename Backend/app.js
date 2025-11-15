const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");

 
const topoRoutes = require("./Routes/topoRoutes");
const resultRoutes = require("./Routes/getResult.routes")


const app = express();

app.use(cors());
app.use(express.json());

connectDB();

 
app.use("/", topoRoutes);

app.use("/api/result",resultRoutes)

 
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
