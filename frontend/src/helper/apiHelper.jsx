
const BASE_URL = "http://127.0.0.1:8000/api";

export const post = async (endpoint, data) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error ||
      result.errors?.join(", ") ||
      result.message ||
      "Something went wrong"
    );
  }

  return result;
};
