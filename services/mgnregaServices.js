import Performance from "../models/Performance.js";

export const getPerformanceData = async (state, district, filters = {}) => {
    const query = {
        state_name: state.toUpperCase(),
        district_name: district.toUpperCase(),
        ...filters,
    };

    const data = await Performance.find(query);
    if (!data.length) throw new Error("Data not found");
    return data;
};
