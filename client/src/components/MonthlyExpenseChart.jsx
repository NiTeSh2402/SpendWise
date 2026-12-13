
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function MonthlyExpenseChart({ expenses }) {
    const monthlyData = expenses
        .filter((item) => item.type === "expense")
        .reduce((result, item) => {
            const date = new Date(item.date);

            const month = date.toLocaleString("en-IN", {
                month: "short",
                year: "numeric"
            });

            const existing = result.find(
                (entry) => entry.month === month
            );

            if (existing) {
                existing.amount += item.amount;
            } else {
                result.push({
                    month,
                    amount: item.amount,
                    timestamp: new Date(
                        date.getFullYear(),
                        date.getMonth(),
                        1
                    ).getTime()
                });
            }

            return result;
        }, [])
        .sort((a, b) => a.timestamp - b.timestamp);

    return (
        <div>
            <h2>Monthly Expenses</h2>

            {monthlyData.length === 0 ? (
                <p>No monthly expense data available.</p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                            dataKey="amount"
                            name="Expenses (₹)"
                            fill="#8884d8"
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}

export default MonthlyExpenseChart;
