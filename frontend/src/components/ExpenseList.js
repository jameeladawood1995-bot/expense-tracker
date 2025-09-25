import React from "react";

function ExpenseList({ expenses }) {
  return (
    <ul className="expense-list">
      {expenses.map((expense, index) => (
        <li key={index}>
          {expense.title} - ₹{expense.amount}
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
