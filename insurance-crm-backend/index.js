const express = require("express");
require("dotenv").config();
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRouter = require("./src/routes/auth");

const PORT = 3000;
console.log("PORT", PORT);

// MiddleWares
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json()); // To parse json -- used to send json form request headers
app.use(cookieParser()); // to get cookie from request

//Routing Connections
app.use("/", authRouter);

app.listen(PORT, () => {
  console.log(`Server connected on ${PORT}.....`);
});
