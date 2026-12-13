
const Expense = require("../models/Expense");

// 1. Add a new expense
const createExpense = async (req, res) => {
    try {
        const { title, amount, category, type, date, description } = req.body;

        if (!title || amount === undefined || !category) {
            return res.status(400).json({
                message: "Title, amount and category are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const expense = await Expense.create({
            title,
            amount: Number(amount),
            category,
            type,
            date,
            description,
            user: req.user.id
        });

        res.status(201).json({
            message: "Expense added successfully",
            expense
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to add expense"
        });
    }
};

// 2. Get all expenses of logged-in user
const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({
            user: req.user.id
        }).sort({ date: -1 });

        res.status(200).json({
            count: expenses.length,
            expenses
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch expenses"
        });
    }
};

// 3. Update an expense
const updateExpense = async (req, res) => {
    try {
        const updatedExpense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            expense: updatedExpense
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update expense"
        });
    }
};

// 4. Delete an expense
const deleteExpense = async (req, res) => {
    try {
        const deletedExpense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete expense"
        });
    }
};

module.exports = {
    createExpense,
    getExpenses,
    updateExpense,
    deleteExpense
};
