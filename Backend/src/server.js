const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const userRouter = require("./routers/userRouter");
const connectDb = require("./config/db");
const cookieParser = require("cookie-parser");
const eventRouter = require("./routers/eventRouter");
const userAuthRouter = require("./routers/userAuthRouter");
const allowToOrganiserRouter = require("./routers/allowToOrganiserRouter");

app.use(cors({
    origin: "http://localhost:5173", // EXACT URL of your React app
    credentials: true                // Required to allow the browser to store cookies
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

connectDb()

app.use("/api/v1/auth", userAuthRouter );
app.use("/api/v1/event", eventRouter);
app.use("/api/v1/auth", allowToOrganiserRouter);
app.use("/api/v1/profile", userRouter);


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});