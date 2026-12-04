
const API_URL = "api/";

async function apiRequest(endpoint, method = "GET", data = null) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(API_URL + endpoint, options);
        return await response.json();
    } catch (error) {
        console.error("API request failed:", error);
        return {
            success: false,
            message: "Unable to connect to the server."
        };
    }
}
