
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Wallet } from "lucide-react";

import { addExpense } from "../services/expenseService";
import "../styles/Dashboard.css";

function AddExpense() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "",
        type: "expense",
        date: new Date().toISOString().split("T")[0],
        description: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            await addExpense({
                ...formData,
                amount: Number(formData.amount)
            });

            setMessage("Transaction added successfully!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to add transaction"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="main-content">

            <header className="dashboard-header">
                <div>
                    <h1>Add Transaction</h1>
                    <p>Record your income or expenses.</p>
                </div>

                <Link to="/dashboard" className="secondary-button">
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>
            </header>

            <section className="transaction-form-container">

                <div className="transaction-form-header">
                    <h2>
                        <Wallet size={22} />
                        Transaction Details
                    </h2>
                    <p>
                        Enter the details of your financial transaction.
                    </p>
                </div>

                <form
                    className="transaction-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label>Transaction Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="e.g. Grocery shopping"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Amount (₹)</label>
                        <input
                            type="number"
                            name="amount"
                            placeholder="Enter amount"
                            min="0.01"
                            step="0.01"
                            value={formData.amount}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select category</option>
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Salary">Salary</option>
                            <option value="Education">Education</option>
                            <option value="Entertainment">
                                Entertainment
                            </option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Transaction Type</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Add a note about this transaction..."
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    {message && (
                        <p className="success-message full-width">
                            {message}
                        </p>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Transaction"}
                        </button>

                        <Link
                            to="/dashboard"
                            className="secondary-button"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </section>
        </main>
    );
}

export default AddExpense;
