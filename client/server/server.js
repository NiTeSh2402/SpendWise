const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
const budgetRoutes = require("./routes/budgetRoutes");

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budgets", budgetRoutes);
app.get("/", (req, res) => {
    res.send("SpendWise API is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};
const protect = require("./middleware/authMiddleware");

app.get("/api/auth/profile", protect, (req, res) => {
    res.status(200).json({
        message: "You accessed a protected route!",
        userId: req.user.id
    });
});

startServer();
