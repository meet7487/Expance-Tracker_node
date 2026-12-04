const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const express = require("express");
const dotenv = require("dotenv");

const dbConnect = require("./dbConnect");
const expenseRouter = require("./Router/expenseRouter");

dotenv.config();

const app = express();

app.use(express.json());

dbConnect();

app.get("/", (req, res) => {
    res.send("Expense Tracker API is Running");
});

app.use("/expenses", expenseRouter);

app.listen(9000, () => {
    console.log("Server running on port 9000");
});