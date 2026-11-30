
function ExpenseList({ expenses, deleteExpense }) {
  if (expenses.length === 0) {
    return <p className="empty">No expenses recorded yet.</p>;
  }

  return (
    <div className="expense-list">

      {expenses.map(expense => (
        <div className="expense-item" key={expense.id}>

          <div className="expense-info">
            <div className="expense-avatar">
              {expense.category.charAt(0)}
            </div>

            <div>
              <h4>{expense.title}</h4>
              <small>
                {expense.category} · {expense.date}
              </small>
            </div>
          </div>

          <div className="expense-actions">
            <strong>
              - KSh {Number(expense.amount).toLocaleString()}
            </strong>

            <button
              className="delete-btn"
              onClick={() => deleteExpense(expense.id)}
              aria-label={`Delete ${expense.title}`}
            >
              Delete
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}

export default ExpenseList;
