
import API from "./api";

export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await API.post("/auth/login", userData);

    if (response.data.token) {
        localStorage.setItem("token", response.data.token);
    }

    return response.data;
};

export const logoutUser = () => {
    localStorage.removeItem("token");
};
