import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import "./css/BudgetTracker.css"; 


const BudgetTracker = () => {
    const [expenses, setExpenses] = useState([]);
    const [amount, setAmount] = useState(0);
    const [category, setCategory] = useState("");

    const addExpense = () => {
        if (amount > 0 && category.trim()) {
            setExpenses([...expenses, { category, amount }]);
            setAmount(0);
            setCategory("");
        }
    };

    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Budget Tracker</h2>
            
            <div className="card p-4 shadow-sm">
                <h4>Add New Expense</h4>
                <div className="form-group mb-3">
                    <label htmlFor="amount">Amount:</label>
                    <input
                        id="amount"
                        type="number"
                        className="form-control"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(parseFloat(e.target.value))}
                    />
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="category">Category:</label>
                    <input
                        id="category"
                        type="text"
                        className="form-control"
                        placeholder="Enter category (e.g., Food)"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </div>
                <button onClick={addExpense} className="btn btn-success w-100">
                    Add Expense
                </button>
            </div>
            
            <div className="card mt-4 p-4 shadow-sm">
                <h4 className="mb-3">Expense List</h4>
                <ul className="list-group">
                    {expenses.map((item, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            {item.category}: ${item.amount.toFixed(2)}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="card mt-4 p-4 shadow-sm">
                <h4>Total Expenses</h4>
                <h5 className="text-right text-success">${total.toFixed(2)}</h5>
            </div>
        </div>
    );
};

export default BudgetTracker;
