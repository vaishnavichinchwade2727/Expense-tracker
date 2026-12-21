// One expense row in the list.
function ExpenseItem({ expense, onEdit, onDelete }) {
  // Show date in simple format, for example 21/12/2026.
  const displayDate = new Date(expense.date).toLocaleDateString("en-IN");

  function handleDelete() {
    const confirmDelete = window.confirm(
      `Delete "${expense.title}" expense?`
    );

    if (confirmDelete) {
      onDelete(expense._id);
    }
  }

  return (
    <li className="expense-item">
      <div>
        <strong>{expense.title}</strong>
        <p>
          {expense.category} | {displayDate}
        </p>
        {expense.note && <p>{expense.note}</p>}
      </div>

      <div className="expense-actions">
        <span className="amount">Rs. {expense.amount}</span>
        <button type="button" onClick={() => onEdit(expense)}>
          Edit
        </button>
        <button type="button" className="delete-button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;
