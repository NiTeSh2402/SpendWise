
import { useCallback, useEffect, useState } from "react";
import { setBudget, getBudget } from "../services/budgetService";
import { getExpenses } from "../services/expenseService";
import "../styles/BudgetCard.css";

const BudgetCard = () => {
    const today = new Date();

    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const [budget, setBudgetAmount] = useState("");
    const [totalExpenses, setTotalExpenses] = useState(0);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    // Fetch budget and expense information
    const fetchBudgetData = useCallback(async () => {
        try {
            setLoading(true);
            setMessage("");

            console.log("Fetching budget...");

            // Fetch monthly budget
            try {
                const budgetData = await getBudget(month, year);

                console.log("Budget response:", budgetData);

                setBudgetAmount(budgetData.budget.amount);
            } catch (error) {
                if (error.response?.status === 404) {
                    setBudgetAmount("");
                } else {
                    throw error;
                }
            }

            // Fetch all expenses
            const expenseData = await getExpenses();

            console.log("Expenses response:", expenseData);

            const expenses = Array.isArray(expenseData)
                ? expenseData
                : expenseData.expenses || [];

            // Filter expenses for the current month and year
            const monthlyTotal = expenses
                .filter((expense) => {
                    const expenseDate = new Date(expense.date);

                    return (
                        expense.type === "expense" &&
                        expenseDate.getMonth() + 1 === month &&
                        expenseDate.getFullYear() === year
                    );
                })
                .reduce(
                    (total, expense) =>
                        total + Number(expense.amount || 0),
                    0
                );

            setTotalExpenses(monthlyTotal);

            console.log("Monthly expenses:", monthlyTotal);

        } catch (error) {
            console.error("Budget loading error:", error);

            setMessage(
                error.response?.data?.message ||
                "Unable to load budget information."
            );
        } finally {
            setLoading(false);
            console.log("Budget loading completed.");
        }
    }, [month, year]);

    // Load data when component mounts
    useEffect(() => {
        console.log("BudgetCard mounted");
        fetchBudgetData();
    }, [fetchBudgetData]);

    // Save or update monthly budget
    const handleSaveBudget = async () => {
        if (!budget || !Number.isFinite(Number(budget)) || Number(budget) <= 0) {
            setMessage("Please enter a valid budget amount.");
            return;
        }

        try {
            setSaving(true);
            setMessage("");

            await setBudget({
                month,
                year,
                amount: Number(budget)
            });

            await fetchBudgetData();

            setMessage("Monthly budget saved successfully!");

        } catch (error) {
            console.error("Save budget error:", error);

            setMessage(
                error.response?.data?.message ||
                "Unable to save budget."
            );
        } finally {
            setSaving(false);
        }
    };

    // Budget calculations
    const remainingBudget = Number(budget || 0) - totalExpenses;

    const budgetPercentage = Number(budget) > 0
        ? (totalExpenses / Number(budget)) * 100
        : 0;

    const isBudgetExceeded =
        Number(budget) > 0 && totalExpenses > Number(budget);

    const isNearLimit =
        Number(budget) > 0 &&
        budgetPercentage >= 80 &&
        !isBudgetExceeded;

    const monthName = new Date(year, month - 1).toLocaleString(
        "en-IN",
        { month: "long" }
    );

    return (
        <div className="budget-card">

            {/* Header */}
            <div className="budget-header">
                <div>
                    <h2>Monthly Budget</h2>
                    <p>Track your monthly spending limit</p>
                </div>

                <span>
                    {monthName} {year}
                </span>
            </div>

            {loading ? (
                <p>Loading budget...</p>
            ) : (
                <>
                    {/* Budget input */}
                    <div className="budget-input-section">
                        <label>Set Monthly Budget (₹)</label>

                        <input
                            type="number"
                            min="1"
                            placeholder="Enter budget amount"
                            value={budget}
                            onChange={(e) =>
                                setBudgetAmount(e.target.value)
                            }
                        />

                        <button
                            onClick={handleSaveBudget}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Budget"}
                        </button>
                    </div>

                    {/* Budget summary */}
                    {Number(budget) > 0 && (
                        <>
                            <div className="budget-summary">

                                <div>
                                    <p>Monthly Budget</p>
                                    <h3>
                                        ₹{Number(budget).toLocaleString("en-IN")}
                                    </h3>
                                </div>

                                <div>
                                    <p>Total Spent</p>
                                    <h3>
                                        ₹{totalExpenses.toLocaleString("en-IN")}
                                    </h3>
                                </div>

                                <div>
                                    <p>Remaining</p>
                                    <h3>
                                        ₹{remainingBudget.toLocaleString("en-IN")}
                                    </h3>
                                </div>

                            </div>

                            {/* Progress bar */}
                            <div className="budget-progress-section">
                                <div className="progress-label">
                                    <span>Budget Usage</span>
                                    <strong>
                                        {budgetPercentage.toFixed(1)}%
                                    </strong>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className={`progress-fill ${
                                            isBudgetExceeded
                                                ? "exceeded"
                                                : isNearLimit
                                                ? "warning"
                                                : ""
                                        }`}
                                        style={{
                                            width: `${Math.min(
                                                budgetPercentage,
                                                100
                                            )}%`
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Budget status */}
                            {isBudgetExceeded && (
                                <p className="budget-danger">
                                    You have exceeded your monthly budget!
                                </p>
                            )}

                            {isNearLimit && (
                                <p className="budget-warning">
                                    Warning! You have used 80% or more of your budget.
                                </p>
                            )}

                            {!isBudgetExceeded && !isNearLimit && (
                                <p className="budget-success">
                                    You are within your monthly budget.
                                </p>
                            )}
                        </>
                    )}
                </>
            )}

            {message && (
                <p className="budget-message">{message}</p>
            )}

        </div>
    );
};

export default BudgetCard;
