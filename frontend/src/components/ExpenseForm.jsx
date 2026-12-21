// Form used for both adding and editing an expense.
import { useEffect, useState } from "react";

const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");

  // When user clicks Edit, fill the form with old values.
  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      // Date from database is long. We only need YYYY-MM-DD for input.
      setDate(editingExpense.date.slice(0, 10));
      setNote(editingExpense.note || "");
    } else {
      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setNote("");
    }
    setFormError("");
  }, [editingExpense]);

  function handleSubmit(event) {
    event.preventDefault();

    // Simple validation before sending data to backend.
    if (!title.trim()) {
      setFormError("Please enter a title");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setFormError("Amount must be more than 0");
      return;
    }

    onSubmit({
      title: title.trim(),
      amount: Number(amount),
      category,
      date: date || new Date().toISOString(),
      note: note.trim(),
    });

    // Clear form after adding. When editing, App clears editingExpense.
    if (!editingExpense) {
      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setNote("");
    }
    setFormError("");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{editingExpense ? "Edit Expense" : "Add Expense"}</h2>

      {formError && <p className="error">{formError}</p>}

      <label>
        Title
        <input
          type="text"
          placeholder="Example: Chai, Bus ticket"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        Amount (Rs.)
        <input
          type="number"
          placeholder="Example: 50"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        Date
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </label>

      <label>
        Note (optional)
        <input
          type="text"
          placeholder="Any small note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </label>

      <button type="submit">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>

      {editingExpense && (
        <button type="button" className="cancel-button" onClick={onCancelEdit}>
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default ExpenseForm;
