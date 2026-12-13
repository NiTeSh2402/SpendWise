
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BudgetCard from "../components/BudgetCard";
import {
    LayoutDashboard,
    Wallet,
    TrendingUp,
    TrendingDown,
    Plus,
    LogOut,
    Pencil,
    Trash2,
    Receipt
} from "lucide-react";

import {
    getExpenses,
    deleteExpense
} from "../services/expenseService";

import ExpenseChart from "../components/ExpenseChart";
import MonthlyExpenseChart from "../components/MonthlyExpenseChart";

import "../styles/Dashboard.css";

function Dashboard() {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter states
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("newest");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const transactionsPerPage = 5;

    const navigate = useNavigate();

    // Fetch transactions
    const fetchExpenses = async () => {
        try {
            const data = await getExpenses();
            setExpenses(data.expenses || []);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch transactions"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Reset pagination whenever filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [categoryFilter, startDate, endDate, searchTerm, sortBy]);

    // Filter and sort transactions
    const filteredExpenses = expenses
        .filter((expense) => {
            const title = (expense.title || "").toLowerCase();
            const category = (expense.category || "").toLowerCase();
            const search = searchTerm.trim().toLowerCase();

            const matchesCategory =
                categoryFilter === "All" ||
                expense.category === categoryFilter;

            const matchesSearch =
                title.includes(search) ||
                category.includes(search);

            const expenseDate = new Date(expense.date);

            const matchesStartDate =
                !startDate ||
                expenseDate >= new Date(`${startDate}T00:00:00`);

            const matchesEndDate =
                !endDate ||
                expenseDate <= new Date(`${endDate}T23:59:59.999`);

            return (
                matchesCategory &&
                matchesSearch &&
                matchesStartDate &&
                matchesEndDate
            );
        })
        .sort((a, b) => {
            if (sortBy === "newest") {
                return new Date(b.date) - new Date(a.date);
            }

            if (sortBy === "oldest") {
                return new Date(a.date) - new Date(b.date);
            }

            if (sortBy === "highest") {
                return b.amount - a.amount;
            }

            if (sortBy === "lowest") {
                return a.amount - b.amount;
            }

            return 0;
        });

    // Calculate totals
    const totalIncome = filteredExpenses
        .filter((item) => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const totalExpenses = filteredExpenses
        .filter((item) => item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0);

    const balance = totalIncome - totalExpenses;

    // Pagination calculations
    const totalPages = Math.ceil(
        filteredExpenses.length / transactionsPerPage
    );

    const currentTransactions = filteredExpenses.slice(
        (currentPage - 1) * transactionsPerPage,
        currentPage * transactionsPerPage
    );

    // Delete transaction
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) return;

        try {
            await deleteExpense(id);
            await fetchExpenses();
        } catch (err) {
            setError("Unable to delete transaction");
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    // Clear all filters
    const clearFilters = () => {
        setSearchTerm("");
        setSortBy("newest");
        setCategoryFilter("All");
        setStartDate("");
        setEndDate("");
        setCurrentPage(1);
    };

    if (loading) {
        return <h2>Loading dashboard...</h2>;
    }

    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="brand">SpendWise.</h2>

                <p className="menu-label">MENU</p>

                <nav className="sidebar-nav">
                    <Link to="/dashboard" className="nav-link active">
                        <LayoutDashboard size={19} />
                        Dashboard
                    </Link>

                    <Link to="/add-expense" className="nav-link">
                        <Receipt size={19} />
                        Add Transaction
                    </Link>
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">

                {/* Header */}
                <header className="dashboard-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>
                            Welcome back! Here's your financial overview.
                        </p>
                    </div>

                    <Link to="/add-expense" className="primary-button">
                        <Plus size={18} />
                        Add Transaction
                    </Link>
                </header>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {/* Summary Cards */}
                <section className="summary-grid">

                    <div className="summary-card">
                        <div className="card-heading">
                            <span>Total Balance</span>
                            <Wallet className="card-icon purple" />
                        </div>

                        <h2>₹{balance.toFixed(2)}</h2>

                        <p className="card-description">
                            Income minus expenses
                        </p>
                    </div>

                    <div className="summary-card">
                        <div className="card-heading">
                            <span>Total Income</span>
                            <TrendingUp className="card-icon green" />
                        </div>

                        <h2 className="green-text">
                            ₹{totalIncome.toFixed(2)}
                        </h2>

                        <p className="card-description">
                            Your total earnings
                        </p>
                    </div>

                    <div className="summary-card">
                        <div className="card-heading">
                            <span>Total Expenses</span>
                            <TrendingDown className="card-icon red" />
                        </div>

                        <h2 className="red-text">
                            ₹{totalExpenses.toFixed(2)}
                        </h2>

                        <p className="card-description">
                            Your total spending
                        </p>
                    </div>

                </section>
                <BudgetCard />

                {/* Charts */}
                <section className="charts-grid">
                    <div className="chart-card">
                        <ExpenseChart expenses={filteredExpenses} />
                    </div>

                    <div className="chart-card">
                        <MonthlyExpenseChart
                            expenses={filteredExpenses}
                        />
                    </div>
                </section>

                {/* Transactions */}
                <section className="transactions-section">

                    <div className="section-heading">
                        <div>
                            <h2>Recent Transactions</h2>
                            <p>Manage your income and expenses.</p>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="filter-container">

                        {/* Search */}
                        <div className="form-group">
                            <label>Search Transactions</label>
                            <input
                                type="text"
                                placeholder="Search by title or category..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />
                        </div>

                        {/* Sorting */}
                        <div className="form-group">
                            <label>Sort By</label>
                            <select
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(e.target.value)
                                }
                            >
                                <option value="newest">
                                    Newest First
                                </option>
                                <option value="oldest">
                                    Oldest First
                                </option>
                                <option value="highest">
                                    Highest Amount
                                </option>
                                <option value="lowest">
                                    Lowest Amount
                                </option>
                            </select>
                        </div>

                        {/* Category */}
                        <div className="form-group">
                            <label>Category</label>
                            <select
                                value={categoryFilter}
                                onChange={(e) =>
                                    setCategoryFilter(e.target.value)
                                }
                            >
                                <option value="All">
                                    All Categories
                                </option>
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

                        {/* Start Date */}
                        <div className="form-group">
                            <label>Start Date</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) =>
                                    setStartDate(e.target.value)
                                }
                            />
                        </div>

                        {/* End Date */}
                        <div className="form-group">
                            <label>End Date</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) =>
                                    setEndDate(e.target.value)
                                }
                            />
                        </div>

                        {/* Clear Filters */}
                        <button
                            type="button"
                            className="clear-button"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                    {/* Transaction Table */}
                    <div className="table-wrapper">
                        <table className="transactions-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Type</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentTransactions.map((item) => (
                                    <tr key={item._id}>
                                        <td className="transaction-title">
                                            {item.title}
                                        </td>

                                        <td>{item.category}</td>

                                        <td>
                                            {new Date(
                                                item.date
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    item.type === "income"
                                                        ? "type-badge income-badge"
                                                        : "type-badge expense-badge"
                                                }
                                            >
                                                {item.type}
                                            </span>
                                        </td>

                                        <td
                                            className={
                                                item.type === "income"
                                                    ? "green-text"
                                                    : "red-text"
                                            }
                                        >
                                            {item.type === "income" ? "+" : "-"}
                                            ₹{Number(item.amount).toFixed(2)}
                                        </td>

                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="edit-button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/edit-expense/${item._id}`
                                                        )
                                                    }
                                                    title="Edit"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(item._id)
                                                    }
                                                    title="Delete"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {currentTransactions.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="empty-state"
                                        >
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="pagination">
                        <span>
                            Showing{" "}
                            {filteredExpenses.length === 0
                                ? 0
                                : (currentPage - 1) *
                                  transactionsPerPage + 1}
                            {" "}to{" "}
                            {Math.min(
                                currentPage * transactionsPerPage,
                                filteredExpenses.length
                            )}
                            {" "}of {filteredExpenses.length} transactions
                        </span>

                        <div>
                            <button
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((page) => page - 1)
                                }
                            >
                                Previous
                            </button>

                            <span>
                                Page {currentPage} of {totalPages || 1}
                            </span>

                            <button
                                disabled={
                                    currentPage >= totalPages ||
                                    totalPages === 0
                                }
                                onClick={() =>
                                    setCurrentPage((page) => page + 1)
                                }
                            >
                                Next
                            </button>
                        </div>
                    </div>

                </section>

            </main>
        </div>
    );
}

export default Dashboard;
