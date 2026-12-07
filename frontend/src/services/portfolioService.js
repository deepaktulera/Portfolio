
import api from "./axios";

export const getPortfolio = () => api.get("/portfolio");

export const updatePortfolio = (payload) => api.put("/portfolio", payload);

export const syncDefaultPortfolio = () => api.post("/portfolio/sync");
