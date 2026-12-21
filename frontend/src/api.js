// All backend calls are kept in this one file.
// Frontend never talks to MongoDB directly.
// It only calls the Express backend APIs.

// Vite proxy sends /api to http://localhost:5000
const API_URL = "/api/expenses";

// Small helper: if backend sends an error, throw it with a message.
async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// Get expenses. Search and category are optional.
export async function getExpenses(search, category) {
  const params = new URLSearchParams();

  if (search) {
    params.append("search", search);
  }

  if (category && category !== "All") {
    params.append("category", category);
  }

  const queryString = params.toString();
  const url = queryString ? `${API_URL}?${queryString}` : API_URL;

  const response = await fetch(url);
  return handleResponse(response);
}

// Add a new expense.
export async function createExpense(expenseData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expenseData),
  });

  return handleResponse(response);
}

// Update one expense by its id.
export async function updateExpense(id, expenseData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expenseData),
  });

  return handleResponse(response);
}

// Delete one expense by its id.
export async function deleteExpense(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}
