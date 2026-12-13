
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";

import {
    getExpenses,
    updateExpense
} from "../services/expenseService";

import "../styles/Dashboard.css";

function EditExpense() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "",
        type: "expense",
        date: "",
        description: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchTransaction = async () => {
            try {
                const data = await getExpenses();

                const transaction = data.expenses.find(
                    (item) => item._id === id
                );

                if (!transaction) {
                    setMessage("Transaction not found.");
                    return;
                }

                setFormData({
                    title: transaction.title,
                    amount: transaction.amount,
                    category: transaction.category,
                    type: transaction.type,
                    date: new Date(transaction.date)
                        .toISOString()
                        .split("T")[0],
                    description: transaction.description || ""
                });

            } catch (error) {
                setMessage("Unable to load transaction.");
            } finally {
                setLoading(false);
            }
        };

        fetchTransaction();
    }, [id]);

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
            setSaving(true);
            setMessage("");

            await updateExpense(id, {
                ...formData,
                amount: Number(formData.amount)
            });

            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to update transaction."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <h2>Loading transaction...</h2>;
    }

    if (message === "Transaction not found.") {
        return (
            <main className="main-content">
                <h2>Transaction not found</h2>
                <Link to="/dashboard">Back to Dashboard</Link>
            </main>
        );
    }

    return (
        <main className="main-content">

            <header className="dashboard-header">
                <div>
                    <h1>Edit Transaction</h1>
                    <p>Update your financial transaction details.</p>
                </div>

                <Link to="/dashboard" className="secondary-button">
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>
            </header>

            <section className="transaction-form-container">

                <div className="transaction-form-header">
                    <h2>
                        <Pencil size={22} />
                        Update Transaction
                    </h2>
                    <p>Modify the details and save your changes.</p>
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
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Salary">Salary</option>
                            <option value="Education">Education</option>
                            <option value="Entertainment">Entertainment</option>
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
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    {message && (
                        <p className="auth-message full-width">
                            {message}
                        </p>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Save Changes"}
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

export default EditExpense;
