import React, { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  // Fetch expenses on load
  useEffect(() => {
    axios.get("http://localhost:5000/api/expenses")
      .then(res => setExpenses(res.data))
      .catch(err => console.error(err));
  }, []);

  const addExpense = (expense) => {
    axios.post("http://localhost:5000/api/expenses", expense)
      .then(res => setExpenses([...expenses, res.data]))
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <ExpenseForm addExpense={addExpense} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;
