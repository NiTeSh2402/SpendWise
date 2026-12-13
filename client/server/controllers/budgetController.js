
const Budget = require("../models/Budget");

// Create or update monthly budget
const setBudget = async (req, res) => {
    try {
        const { month, year, amount } = req.body;

        // Validate input
        if (
            !Number.isInteger(Number(month)) ||
            Number(month) < 1 ||
            Number(month) > 12 ||
            !Number.isInteger(Number(year)) ||
            Number(year) < 2000 ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide a valid month, year and budget amount."
            });
        }

        // Find existing budget or create a new one
        const budget = await Budget.findOneAndUpdate(
            {
                user: req.user.id,
                month: Number(month),
                year: Number(year)
            },
            {
                $set: {
                    amount: Number(amount)
                },
                $setOnInsert: {
                    user: req.user.id,
                    month: Number(month),
                    year: Number(year)
                }
            },
            { returnDocument: 'after', upsert: true }
        );

        res.status(200).json({
            message: "Monthly budget saved successfully",
            budget
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to save budget",
            error: error.message
        });
    }
};

// Get budget for a particular month
const getBudget = async (req, res) => {
    try {
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        if (
            !Number.isInteger(month) ||
            month < 1 ||
            month > 12 ||
            !Number.isInteger(year) ||
            year < 2000
        ) {
            return res.status(400).json({
                message: "Please provide a valid month and year."
            });
        }

        const budget = await Budget.findOne({
            user: req.user.id,
            month,
            year
        });

        if (!budget) {
            return res.status(404).json({
                message: "No budget found for this month."
            });
        }

        res.status(200).json({
            budget
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch budget",
            error: error.message
        });
    }
};

module.exports = {
    setBudget,
    getBudget
};
