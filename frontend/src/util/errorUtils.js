export const extractErrorMessages = (error) => {

    if (!error) return null;

    if (error.response?.data) {

        const data = error.response.data;

        // Handle Zod validation errors (array format)

        if (data.errors && Array.isArray(data.errors)) {
            return data.errors
                .map(err => err.message)
                .join(",");
        }

        // Handle single error message
        if (data.message) {
            return data.message;
        }

        // Handle string error
        if (data.error) {
            return data.error;
        }
    }

    // Handle general JavaScript error
    if (error.message) {
        return error.message;
    }

    // Default error message
    return "Something went wrong";
};