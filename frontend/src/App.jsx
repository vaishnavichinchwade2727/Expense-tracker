// Main page of the app.
// This file holds the state and connects all components.
import { useEffect, useState } from "react";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api.js";
import ExpenseForm from "./components/ExpenseForm.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ExpenseList from "./components/ExpenseList.jsx";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);

  // Load expenses from backend.
  // This runs on page load, and again when search or category changes.
  async function loadExpenses() {
    try {
      setLoading(true);
      setError("");

      const data = await getExpenses(search, category);
      setExpenses(data);
    } catch (err) {
      setError(
        "Could not load expenses. Please check if backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, [search, category]);

  // Add new expense, or update if user is editing.
  async function handleSubmit(expenseData) {
    try {
      setError("");

      if (editingExpense) {
        await updateExpense(editingExpense._id, expenseData);
        setEditingExpense(null);
      } else {
        await createExpense(expenseData);
      }

      // Refresh list after add or update.
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      await deleteExpense(id);
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  // Total of expenses currently shown on screen.
  const totalAmount = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="container">
      <h1>Simple Expense Tracker</h1>
      <p className="subtitle">Track your daily expenses easily.</p>

      <div className="card total-card">
        <span>Total shown</span>
        <strong>Rs. {totalAmount}</strong>
      </div>

      <ExpenseForm
        onSubmit={handleSubmit}
        editingExpense={editingExpense}
        onCancelEdit={() => setEditingExpense(null)}
      />

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading expenses...</p>
      ) : (
        <ExpenseList
          expenses={expenses}
          onEdit={setEditingExpense}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
