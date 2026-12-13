import API from "./api";

export const setBudget = async (budgetData) => {
    const response = await API.post("/budgets", budgetData);
    return response.data;
};

export const getBudget = async (month, year) => {
    const response = await API.get(
        `/budgets?month=${month}&year=${year}`
    );
    return response.data;
};