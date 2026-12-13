
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function ExpenseChart({ expenses }) {
    const categoryData = expenses
        .filter((item) => item.type === "expense")
        .reduce((result, item) => {
            const existing = result.find(
                (category) => category.name === item.category
            );

            if (existing) {
                existing.value += item.amount;
            } else {
                result.push({
                    name: item.category,
                    value: item.amount
                });
            }

            return result;
        }, []);

    const COLORS = [
        "#0088FE",
        "#00C49F",
        "#FFBB28",
        "#FF8042",
        "#8884d8",
        "#FF6384",
        "#36A2EB"
    ];

    return (
        <div>
            <h2>Expenses by Category</h2>

            {categoryData.length === 0 ? (
                <p>No expense data available.</p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={categoryData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >
                            {categoryData.map((entry, index) => (
                                <Cell
                                    key={entry.name}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}

export default ExpenseChart;
